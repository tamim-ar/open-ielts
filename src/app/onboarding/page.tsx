import { redirect } from "next/navigation";
import { getCurrentProfile } from "@/lib/profile";
import { ProfileForm } from "@/components/profile-form";
import { PageHead } from "@/components/ui";
import { saveProfile } from "./actions";
export const dynamic = "force-dynamic";

export default async function Onboarding() {
  const profile = await getCurrentProfile();
  if (!profile) redirect("/auth/sign-in");
  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <PageHead title="Set up your study plan" sub="Tell us your goal — your dashboard, countdown and daily tasks will match it. Free forever, change anytime." />
      <ProfileForm profile={profile} action={saveProfile} submitLabel="Save and go to dashboard" />
    </div>
  );
}
