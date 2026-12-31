"use server";
import { revalidatePath } from "next/cache";
import { eq, inArray } from "drizzle-orm";
import { getDb } from "@/db";
import { answers, attempts, contributions, users, vocabProgress } from "@/db/schema";
import { getCurrentProfile, type Role } from "@/lib/profile";

const ROLES: Role[] = ["STUDENT", "CONTRIBUTOR", "REVIEWER", "ADMIN"];

export async function changeRole(formData: FormData) {
  const me = await getCurrentProfile();
  if (!me || me.role !== "ADMIN") return;
  const userId = String(formData.get("userId") ?? "");
  const role = String(formData.get("role") ?? "") as Role;
  if (!userId || userId === me.id || !ROLES.includes(role)) return; // cannot demote self
  const db = getDb(); if (!db) return;
  await db.update(users).set({ role }).where(eq(users.id, userId));
  revalidatePath("/admin");
}

export async function reviewContribution(formData: FormData) {
  const me = await getCurrentProfile();
  if (!me || (me.role !== "ADMIN" && me.role !== "REVIEWER")) return;
  const id = String(formData.get("id") ?? "");
  const status = formData.get("decision") === "approve" ? "PUBLISHED" : "REJECTED";
  if (!id) return;
  const db = getDb(); if (!db) return;
  await db.update(contributions).set({ status }).where(eq(contributions.id, id));
  revalidatePath("/admin");
}

/**
 * Delete a user's app data. Admin-only, cannot delete self.
 * Order respects FKs: contributions (no cascade) and answers first,
 * then attempts / vocab_progress (cascade from users, deleted explicitly),
 * then the users row.
 * NOTE: the Neon Auth account itself is NOT deleted (not in app DB) —
 * if they sign in again, getCurrentProfile recreates a STUDENT profile
 * (ADMIN only when the email is in ADMIN_EMAILS).
 */
export async function deleteUser(formData: FormData) {
  const me = await getCurrentProfile();
  if (!me || me.role !== "ADMIN") return;
  const userId = String(formData.get("userId") ?? "");
  if (!userId || userId === me.id) return; // cannot delete self
  const db = getDb(); if (!db) return;
  const userAttempts = await db.select({ id: attempts.id }).from(attempts)
    .where(eq(attempts.userId, userId));
  if (userAttempts.length) {
    await db.delete(answers).where(inArray(answers.attemptId, userAttempts.map((a) => a.id)));
  }
  await db.delete(attempts).where(eq(attempts.userId, userId));
  await db.delete(vocabProgress).where(eq(vocabProgress.userId, userId));
  await db.delete(contributions).where(eq(contributions.authorId, userId));
  await db.delete(users).where(eq(users.id, userId));
  revalidatePath("/admin");
  revalidatePath("/leaderboard");
}
