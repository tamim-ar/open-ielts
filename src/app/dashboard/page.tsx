import Link from "next/link";
import { CalendarDays, Flame, Lightbulb, Medal, Target, TrendingUp, Zap } from "lucide-react";
import { leaders, skills } from "@/lib/content";
import { BandGauge, DemoBadge, Progress, SectionTitle, TaskList, WeekChart } from "@/components/ui";
import { getCurrentProfile, profileComplete } from "@/lib/profile";
export const dynamic = "force-dynamic";

const stats = [
  { icon: Target, label: "Estimated band", value: "6.5", sub: "Target 7.5 · +1.0 to go", cls: "bg-emerald-100 text-emerald-800" },
  { icon: Flame, label: "Streak", value: "6 days", sub: "Best 12 · freeze available", cls: "bg-orange-100 text-orange-800" },
  { icon: Zap, label: "XP", value: "1,240", sub: "Level 5 · 260 to Level 6", cls: "bg-violet-100 text-violet-800" },
  { icon: Medal, label: "Rank", value: "#128", sub: "Bronze league", cls: "bg-amber-100 text-amber-800" },
];
const consistency = [1, 1, 0, 1, 1, 1, 0, 1, 1, 1, 1, 0, 1, 1];

export default async function Dashboard() {
  const profile = await getCurrentProfile();
  const complete = profileComplete(profile);
  const daysLeft = profile?.examDate ? Math.max(0, Math.ceil((new Date(profile.examDate).getTime() - Date.now()) / 86400000)) : null;
  const liveStats = profile ? [
    { icon: Target, label: "Target band", value: profile.targetBand?.toFixed(1) ?? "—", sub: complete ? `${profile.examType === "ACADEMIC" ? "Academic" : "General Training"} · ${profile.dailyMinutes} min/day` : "Finish onboarding to set target", cls: "bg-emerald-100 text-emerald-800" },
    { icon: Flame, label: "Streak", value: `${profile.streakDays} days`, sub: "Keep it going", cls: "bg-orange-100 text-orange-800" },
    { icon: Zap, label: "XP", value: profile.xp.toLocaleString(), sub: `Role: ${profile.role}`, cls: "bg-violet-100 text-violet-800" },
    { icon: Medal, label: "Exam countdown", value: daysLeft != null ? `${daysLeft} days` : "—", sub: profile.examDate ? new Date(profile.examDate).toLocaleDateString() : "Set exam date", cls: "bg-amber-100 text-amber-800" },
  ] : stats;
  return (
    <div className="space-y-6">
      <div className="fade-up flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-sm font-medium text-zinc-500">Assalamu alaikum{profile?.name ? `, ${profile.name}` : ""} 👋</p>
          <h1 className="mt-0.5 text-3xl font-black tracking-tight sm:text-4xl">Your IELTS dashboard</h1>
        </div>
        <div className="flex gap-2">
          {!profile && <DemoBadge />}
          <span className="chip bg-white px-3.5 py-2 ring-1 ring-zinc-200"><CalendarDays size={14} className="text-emerald-700" /> {daysLeft != null ? `Exam in ${daysLeft} days` : "Exam in 42 days"}</span>
        </div>
      </div>

      {profile && !complete && (
        <div className="flex flex-wrap items-center gap-3 rounded-3xl bg-amber-50 p-5 ring-1 ring-amber-200">
          <p className="text-sm leading-6 text-amber-900"><b>Finish your setup:</b> set target band + exam date so your plan and countdown are real.</p>
          <Link href="/onboarding" className="btn ml-auto bg-pine-900 text-white">Complete onboarding</Link>
        </div>
      )}
      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {liveStats.map(({ icon: Icon, label, value, sub, cls }, i) => (
          <div key={label} className="card card-hover fade-up p-5" style={{ animationDelay: `${i * 60}ms` }}>
            <span className={`grid h-10 w-10 place-items-center rounded-2xl ${cls}`}><Icon size={19} /></span>
            <p className="mt-3 text-xs font-bold uppercase tracking-wide text-zinc-500">{label}</p>
            <p className="mt-0.5 text-2xl font-black">{value}</p>
            <p className="text-sm text-zinc-500">{sub}</p>
          </div>
        ))}
      </section>

      <section className="grid gap-4 lg:grid-cols-5">
        <div className="card p-6 lg:col-span-2">
          <SectionTitle>Band estimate</SectionTitle>
          <div className="mt-3"><BandGauge target={profile?.targetBand ?? 7.5} /></div>
          <div className="mt-4 grid grid-cols-3 gap-2 text-center text-xs">
            {[["6.0", "2 wks ago"], ["6.5", "now"], ["7.5", "target"]].map(([v, l]) => (
              <div key={l} className="rounded-2xl bg-zinc-50 p-2.5"><p className="text-base font-black">{v}</p><p className="text-zinc-500">{l}</p></div>
            ))}
          </div>
          <p className="mt-4 flex gap-2 rounded-2xl bg-emerald-50 p-3.5 text-sm leading-6 text-emerald-900">
            <TrendingUp size={17} className="mt-0.5 shrink-0" />
            At this pace you reach <b>&nbsp;7.0 in ~3 weeks&nbsp;</b> — Writing is the fastest lever.
          </p>
        </div>

        <div className="card p-6 lg:col-span-3">
          <SectionTitle href="/practice">Skill progress</SectionTitle>
          <div className="mt-5 space-y-5">
            {skills.map((s) => (
              <Link key={s.slug} href={s.href} className="group block">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-semibold group-hover:text-emerald-800">{s.name}</span>
                  <span className="text-zinc-500">Band <b className="text-zinc-900">{s.band.toFixed(1)}</b> · {s.progress}% of goal</span>
                </div>
                <div className="mt-2"><Progress value={s.progress} bar={s.bar} /></div>
              </Link>
            ))}
          </div>
          <p className="mt-5 flex gap-2 rounded-2xl bg-amber-50 p-3.5 text-sm leading-6 text-amber-900">
            <Lightbulb size={17} className="mt-0.5 shrink-0 text-amber-600" />
            <span>Weakest skill: <b>Writing (6.0)</b>. One Task 2 with AI feedback today moves you closest to 7.5.</span>
          </p>
        </div>
      </section>

      <section className="grid gap-4 lg:grid-cols-5">
        <div className="card p-6 lg:col-span-3">
          <SectionTitle href="/study-plan">Today&apos;s tasks</SectionTitle>
          <div className="mt-4"><TaskList /></div>
          <Link href="/study-plan" className="btn mt-4 bg-pine-900 text-white">View full study plan</Link>
        </div>
        <div className="card p-6 lg:col-span-2">
          <SectionTitle>Practice minutes</SectionTitle>
          <div className="mt-2"><WeekChart dark /></div>
          <div className="mt-4 flex gap-1" aria-label="14-day consistency">
            {consistency.map((on, i) => (
              <span key={i} title={on ? "Practiced" : "Missed"} className={`h-3.5 flex-1 rounded-md ${on ? "bg-emerald-500" : "bg-zinc-200"}`} />
            ))}
          </div>
          <p className="mt-2 text-xs text-zinc-500">14-day consistency · 11 of 14 days practiced</p>
        </div>
      </section>

      <section className="grid gap-4 lg:grid-cols-5">
        <div className="card p-6 lg:col-span-2">
          <SectionTitle href="/leaderboard">Leaderboard</SectionTitle>
          <ol className="mt-4 space-y-1.5">
            {[...leaders.slice(0, 5), leaders[6]].map(([n, b, x], i) => (
              <li key={n} className={`flex items-center gap-3 rounded-2xl p-2.5 ${n === "You" ? "bg-emerald-50 ring-1 ring-emerald-200" : ""}`}>
                <span className={`grid h-8 w-8 place-items-center rounded-full text-sm font-black ${i < 3 ? "bg-amber-100 text-amber-800" : "bg-zinc-100"}`}>{n === "You" ? 7 : i + 1}</span>
                <span className="font-medium">{n}</span>
                <span className="ml-auto text-sm text-zinc-500">Band {b.toFixed(1)} · {x.toLocaleString()} XP</span>
              </li>
            ))}
          </ol>
        </div>
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-pine-950 to-emerald-800 p-6 text-white lg:col-span-3">
          <div className="hero-grid absolute inset-0" aria-hidden />
          <div className="relative">
            <span className="chip bg-amber-400 text-pine-950">NEXT MILESTONE</span>
            <h2 className="mt-3 text-2xl font-black">Full mock this Saturday</h2>
            <p className="mt-2 max-w-md leading-7 text-emerald-100/85">
              165 minutes, computer-delivered format, instant band estimate with explanations for every answer.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Link href="/mock" className="btn bg-amber-400 text-pine-950">Browse mocks</Link>
              <Link href="/practice" className="btn bg-white/10 text-white ring-1 ring-white/30">Warm-up drills</Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
