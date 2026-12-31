import { cache } from "react";
import { desc, eq } from "drizzle-orm";
import { getDb } from "@/db";
import { attempts, tests, users, vocabProgress } from "@/db/schema";

export type SkillStat = { attempts: number; avgBand: number | null };
export type UserStats = {
  totalAttempts: number;
  avgBand: number | null;
  bySkill: Record<string, SkillStat>;
  last7Days: { d: string; m: number }[]; // attempts per day
  last14: boolean[];
  vocabDue: number;
  vocabTotal: number;
};

const empty = (): UserStats => ({
  totalAttempts: 0, avgBand: null, bySkill: {},
  last7Days: Array.from({ length: 7 }, (_, i) => {
    const d = new Date(); d.setDate(d.getDate() - (6 - i));
    return { d: d.toLocaleDateString("en", { weekday: "short" }), m: 0 };
  }),
  last14: Array(14).fill(false), vocabDue: 0, vocabTotal: 0,
});

/** Real stats from DB attempts/vocab_progress. Zeros when no DB / no attempts. */
export const getUserStats = cache(async (userId: string | null | undefined): Promise<UserStats> => {
  const out = empty();
  if (!userId) return out;
  const db = getDb(); if (!db) return out;
  try {
    const [rows, vocab] = await Promise.all([db.select({
      band: attempts.band, submittedAt: attempts.submittedAt,
      startedAt: attempts.startedAt, skill: tests.skill,
    }).from(attempts).leftJoin(tests, eq(attempts.testId, tests.id))
      .where(eq(attempts.userId, userId)),
      db.select({ dueAt: vocabProgress.dueAt }).from(vocabProgress)
        .where(eq(vocabProgress.userId, userId))]);
    out.totalAttempts = rows.length;
    const bands = rows.map((r) => r.band).filter((b): b is number => b != null);
    out.avgBand = bands.length ? bands.reduce((a, b) => a + b, 0) / bands.length : null;
    for (const r of rows) {
      const key = (r.skill ?? "READING").toLowerCase();
      const s = out.bySkill[key] ?? { attempts: 0, avgBand: null };
      s.attempts += 1; out.bySkill[key] = s;
      const when = new Date(r.submittedAt ?? r.startedAt);
      const dayDiff = Math.floor((Date.now() - when.getTime()) / 86400000);
      if (dayDiff >= 0 && dayDiff < 7) out.last7Days[6 - dayDiff].m += 1;
      if (dayDiff >= 0 && dayDiff < 14) out.last14[13 - dayDiff] = true;
    }
    for (const key of Object.keys(out.bySkill)) {
      const bs = rows.filter((r) => (r.skill ?? "READING").toLowerCase() === key && r.band != null).map((r) => r.band as number);
      out.bySkill[key].avgBand = bs.length ? bs.reduce((a, b) => a + b, 0) / bs.length : null;
    }
    out.vocabTotal = vocab.length;
    out.vocabDue = vocab.filter((v) => new Date(v.dueAt).getTime() <= Date.now()).length;
  } catch { return empty(); }
  return out;
});

export type Leader = { id: string; name: string | null; email: string; xp: number; targetBand: number | null; streakDays: number };
/** Real leaderboard from users.xp. Empty when no DB / no users. */
export const getLeaderboard = cache(async (limit = 50): Promise<Leader[]> => {
  const db = getDb(); if (!db) return [];
  try {
    return await db.select({
      id: users.id, name: users.name, email: users.email,
      xp: users.xp, targetBand: users.targetBand, streakDays: users.streakDays,
    }).from(users).orderBy(desc(users.xp)).limit(limit);
  } catch { return []; }
});
