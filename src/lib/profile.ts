import { cache } from "react";
import { cookies } from "next/headers";
import { count, desc, eq } from "drizzle-orm";
import { auth } from "@/lib/auth/server";
import { getDb } from "@/db";
import { users } from "@/db/schema";

export type Profile = typeof users.$inferSelect;
export type Role = Profile["role"];

export function isAdminEmail(email?: string | null) {
  if (!email) return false;
  const list = (process.env.ADMIN_EMAILS ?? "")
    .split(",").map((e) => e.trim().toLowerCase()).filter(Boolean);
  return list.includes(email.toLowerCase());
}

/**
 * Current signed-in user's app profile, created on first visit.
 * users.id = Neon Auth user id. Returns null when signed out,
 * DATABASE_URL is missing, or the DB is unreachable (signed-out / no-DB state).
 * ADMIN_EMAILS (comma-separated env) always grants ADMIN.
 * If no ADMIN_EMAILS is set, the very first user becomes ADMIN.
 */
export const getCurrentProfile = cache(async (): Promise<Profile | null> => {
  // Guest fast-path: no Neon Auth session cookie -> skip the remote
  // session check entirely (biggest per-request latency for visitors).
  try {
    const jar = await cookies();
    if (!jar.getAll().some((c) => c.name.includes("session_token"))) return null;
  } catch { /* fall through to session check */ }
  let sessionUser: { id: string; email: string; name?: string | null; image?: string | null } | null = null;
  try {
    const { data } = await auth.getSession();
    if (data?.user?.id && data.user.email) sessionUser = data.user;
  } catch { return null; }
  if (!sessionUser) return null;

  const db = getDb();
  if (!db) return null;
  try {
    const existing = await db.select().from(users).where(eq(users.id, sessionUser.id)).limit(1);
    if (existing[0]) {
      if (isAdminEmail(sessionUser.email) && existing[0].role !== "ADMIN") {
        const [updated] = await db.update(users).set({ role: "ADMIN" })
          .where(eq(users.id, sessionUser.id)).returning();
        return updated ?? existing[0];
      }
      return existing[0];
    }
    let role: Role = isAdminEmail(sessionUser.email) ? "ADMIN" : "STUDENT";
    if (role === "STUDENT" && !(process.env.ADMIN_EMAILS ?? "").trim()) {
      const [{ value }] = await db.select({ value: count() }).from(users);
      if (value === 0) role = "ADMIN"; // first user bootstraps admin
    }
    const [created] = await db.insert(users).values({
      id: sessionUser.id, email: sessionUser.email,
      name: sessionUser.name ?? null, image: sessionUser.image ?? null, role,
    }).onConflictDoNothing().returning();
    if (created) return created;
    const [row] = await db.select().from(users).where(eq(users.id, sessionUser.id)).limit(1);
    return row ?? null;
  } catch { return null; }
});

export function profileComplete(p: Profile | null) {
  return !!p && p.targetBand != null && p.examDate != null;
}
export { desc };
