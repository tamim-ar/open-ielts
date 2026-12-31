"use server";
import { revalidatePath } from "next/cache";
import { eq } from "drizzle-orm";
import { getDb } from "@/db";
import { contributions, users } from "@/db/schema";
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
