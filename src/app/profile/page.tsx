import { redirect } from "next/navigation";
import { getCurrentProfile } from "@/lib/profile";
import { ProfileForm } from "@/components/profile-form";
import { PageHead } from "@/components/ui";
import { saveProfile } from "@/app/onboarding/actions";
export const dynamic = "force-dynamic";

export default async function ProfilePage() {
  const profile = await getCurrentProfile();
  if (!profile) redirect("/auth/sign-in");
  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <PageHead title="Your profile" sub={`${profile.name ?? "Student"} · ${profile.email}`} />
      <div className="flex flex-wrap gap-2">
        <span className="chip bg-emerald-100 text-emerald-800">Role: {profile.role}</span>
        <span className="chip bg-violet-100 text-violet-800">{profile.xp.toLocaleString()} XP</span>
        <span className="chip bg-orange-100 text-orange-800">{profile.streakDays}-day streak</span>
      </div>
      <ProfileForm profile={profile} action={saveProfile} submitLabel="Save changes" />
    </div>
  );
}
