import Link from "next/link";
import { CalendarDays, Check, Flame, Target } from "lucide-react";
import { PageHead, Progress, SectionTitle, TaskList } from "@/components/ui";
import { getCurrentProfile, profileComplete } from "@/lib/profile";
import { getUserStats } from "@/lib/stats";
export const dynamic = "force-dynamic";

const plan = [
  { d: "Day 1", t: "Writing Task 2 · Speaking Part 2", dot: "bg-emerald-500", state: "current" },
  { d: "Day 2", t: "Listening Parts 3–4 · Map labelling", dot: "bg-sky-500", state: "" },
  { d: "Day 3", t: "Reading sample test · TFNG drill", dot: "bg-emerald-500", state: "" },
  { d: "Day 4", t: "Writing Task 1 charts · Vocab review", dot: "bg-amber-500", state: "" },
  { d: "Day 5", t: "Speaking Parts 1–3 · Recorder practice", dot: "bg-rose-500", state: "" },
  { d: "Day 6", t: "Full mock test", dot: "bg-pine-900", state: "mock" },
  { d: "Day 7", t: "Review mistakes · Grammar focus", dot: "bg-violet-500", state: "" },
];

export default async function StudyPlan() {
  const profile = await getCurrentProfile();
  const complete = profileComplete(profile);
  const stats = await getUserStats(profile?.id);
  const daily = profile?.dailyMinutes ?? 30;
  const daysLeft = profile?.examDate ? Math.max(0, Math.ceil((new Date(profile.examDate).getTime() - Date.now()) / 86400000)) : null;
  return (
    <div className="space-y-6">
      <PageHead title="Study plan"
        sub={complete
          ? `Target band ${profile!.targetBand!.toFixed(1)}, exam in ${daysLeft} days, ${daily} minutes a day.`
          : "Complete onboarding to build your plan from your target band, exam date and daily minutes."} />
      {!complete && (
        <div className="flex flex-wrap items-center gap-3 rounded-3xl bg-amber-50 p-5 ring-1 ring-amber-200">
          <p className="text-sm leading-6 text-amber-900"><b>No plan yet:</b> complete onboarding first — the schedule below is a suggested template.</p>
          <Link href={profile ? "/onboarding" : "/auth/sign-up"} className="btn ml-auto bg-pine-900 text-white">{profile ? "Complete onboarding" : "Create free account"}</Link>
        </div>
      )}
      <section className="grid gap-4 sm:grid-cols-3">
        {[
          { icon: Target, k: "Target band", v: profile?.targetBand?.toFixed(1) ?? "—", s: stats.avgBand != null ? `Average attempt ${stats.avgBand.toFixed(1)}` : "No attempts yet" },
          { icon: CalendarDays, k: "Exam countdown", v: daysLeft != null ? `${daysLeft} days` : "—", s: profile?.examDate ? new Date(profile.examDate).toLocaleDateString() : "Set exam date" },
          { icon: Flame, k: "Streak", v: `${profile?.streakDays ?? 0} days`, s: profile ? `${profile.xp.toLocaleString()} XP` : "Sign in to track" },
        ].map(({ icon: Icon, k, v, s }) => (
          <div key={k} className="card card-hover p-5">
            <span className="grid h-10 w-10 place-items-center rounded-2xl bg-emerald-100 text-emerald-800"><Icon size={19} /></span>
            <p className="mt-3 text-xs font-bold uppercase tracking-wide text-zinc-500">{k}</p>
            <p className="mt-0.5 text-2xl font-black">{v}</p>
            <p className="text-sm text-zinc-500">{s}</p>
          </div>
        ))}
      </section>

      <section className="grid gap-4 lg:grid-cols-5">
        <div className="card p-6 lg:col-span-3">
          <SectionTitle>Suggested week</SectionTitle>
          <ol className="relative mt-6 space-y-1 before:absolute before:bottom-4 before:left-[13px] before:top-2 before:w-0.5 before:bg-zinc-200">
            {plan.map((day) => (
              <li key={day.d} className="relative flex gap-4 pb-4 last:pb-0">
                <span className={`z-10 grid h-7 w-7 shrink-0 place-items-center rounded-full ring-4 ring-white ${day.dot} text-white`}>
                  {day.state === "current" ? <Check size={14} strokeWidth={3} /> : <span className="h-2 w-2 rounded-full bg-white" />}
                </span>
                <div className={`flex flex-1 flex-wrap items-center gap-2 rounded-2xl p-3.5 ${day.state === "current" ? "bg-emerald-50 ring-1 ring-emerald-200" : day.state === "mock" ? "bg-amber-50 ring-1 ring-amber-200" : "bg-zinc-50"}`}>
                  <span className="min-w-0">
                    <b>{day.d}</b>
                    {day.state === "mock" && <span className="chip ml-2 bg-amber-400 text-pine-950">MOCK DAY</span>}
                    <span className="block text-sm text-zinc-600">{day.t}</span>
                  </span>
                  <span className="chip ml-auto bg-white ring-1 ring-zinc-200">{day.state === "mock" ? 165 : daily} min</span>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div className="space-y-4 lg:col-span-2">
          <div className="card p-6">
            <SectionTitle>Daily goal</SectionTitle>
            <p className="mt-3 text-4xl font-black">0<span className="text-base font-medium text-zinc-500"> / {daily} min today</span></p>
            <div className="mt-3"><Progress value={0} h="h-3" /></div>
            <ul className="mt-4 space-y-2 text-sm text-zinc-600">
              <li className="flex justify-between"><span>Attempts (total)</span><b className="text-zinc-900">{stats.totalAttempts}</b></li>
              <li className="flex justify-between"><span>Vocabulary due</span><b className="text-zinc-900">{stats.vocabDue}</b></li>
            </ul>
          </div>
          <div className="card p-6">
            <SectionTitle href="/practice">Suggested today</SectionTitle>
            <div className="mt-4"><TaskList compact /></div>
            <Link href="/mock" className="btn mt-4 w-full bg-pine-900 text-white">Browse mock catalog</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
