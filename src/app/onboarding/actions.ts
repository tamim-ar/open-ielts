"use server";
import { redirect } from "next/navigation";
import { eq } from "drizzle-orm";
import { getDb } from "@/db";
import { users } from "@/db/schema";
import { getCurrentProfile } from "@/lib/profile";

export async function saveProfile(formData: FormData) {
  const profile = await getCurrentProfile();
  if (!profile) redirect("/auth/sign-in");
  const db = getDb();
  if (db) {
    const examType = formData.get("examType") === "GENERAL_TRAINING" ? "GENERAL_TRAINING" : "ACADEMIC";
    const targetBand = Math.min(9, Math.max(0, Number(formData.get("targetBand")) || 7.5));
    const examDateRaw = String(formData.get("examDate") ?? "");
    const examDate = examDateRaw ? new Date(examDateRaw) : null;
    const dailyMinutes = Math.min(600, Math.max(5, Number(formData.get("dailyMinutes")) || 30));
    const language = formData.get("language") === "bn" ? "bn" : "en";
    await db.update(users).set({ examType, targetBand, examDate, dailyMinutes, language })
      .where(eq(users.id, profile.id));
  }
  redirect("/dashboard");
}
