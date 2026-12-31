import Link from "next/link";
import { CalendarDays, Flame, Lightbulb, Medal, Target, TrendingUp, Zap } from "lucide-react";
import { skills } from "@/lib/content";
import { BandGauge, EmptyState, Progress, SectionTitle, TaskList, WeekChart } from "@/components/ui";
import { getCurrentProfile, profileComplete } from "@/lib/profile";
import { getLeaderboard, getUserStats } from "@/lib/stats";
export const dynamic = "force-dynamic";

export default async function Dashboard() {
  const [profile, leaders] = await Promise.all([getCurrentProfile(), getLeaderboard(5)]);
  const complete = profileComplete(profile);
  const stats = await getUserStats(profile?.id);
  const daysLeft = profile?.examDate ? Math.max(0, Math.ceil((new Date(profile.examDate).getTime() - Date.now()) / 86400000)) : null;
  const liveStats = [
    { icon: Target, label: "Target band", value: profile?.targetBand?.toFixed(1) ?? "—", sub: profile ? (complete ? `${profile.examType === "ACADEMIC" ? "Academic" : "General Training"} · ${profile.dailyMinutes} min/day` : "Finish onboarding to set target") : "Complete onboarding", cls: "bg-emerald-100 text-emerald-800" },
    { icon: Flame, label: "Streak", value: `${profile?.streakDays ?? 0} days`, sub: profile ? "Keep it going" : "Sign in to track streaks", cls: "bg-orange-100 text-orange-800" },
    { icon: Zap, label: "XP", value: (profile?.xp ?? 0).toLocaleString(), sub: profile ? `Role: ${profile.role} · ${stats.totalAttempts} attempts` : "0 attempts yet", cls: "bg-violet-100 text-violet-800" },
    { icon: Medal, label: "Exam countdown", value: daysLeft != null ? `${daysLeft} days` : "—", sub: profile?.examDate ? new Date(profile.examDate).toLocaleDateString() : "Set exam date", cls: "bg-amber-100 text-amber-800" },
  ];
  const practiced = stats.last14.filter(Boolean).length;
  return (
    <div className="space-y-6">
      <div className="fade-up flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-sm font-medium text-zinc-500">Assalamu alaikum{profile?.name ? `, ${profile.name}` : ""} 👋</p>
          <h1 className="mt-0.5 text-3xl font-black tracking-tight sm:text-4xl">Your IELTS dashboard</h1>
        </div>
        <span className="chip bg-white px-3.5 py-2 ring-1 ring-zinc-200"><CalendarDays size={14} className="text-emerald-700" /> {daysLeft != null ? `Exam in ${daysLeft} days` : "No exam date set"}</span>
      </div>

      {!complete && (
        <div className="flex flex-wrap items-center gap-3 rounded-3xl bg-amber-50 p-5 ring-1 ring-amber-200">
          <p className="text-sm leading-6 text-amber-900"><b>Complete onboarding:</b> set target band + exam date so your plan and countdown are real.</p>
          <Link href={profile ? "/onboarding" : "/auth/sign-up"} className="btn ml-auto bg-pine-900 text-white">{profile ? "Complete onboarding" : "Create free account"}</Link>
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
          <div className="mt-3"><BandGauge band={stats.avgBand} target={profile?.targetBand ?? null} /></div>
          {stats.totalAttempts === 0 ? (
            <div className="mt-4"><EmptyState title="No attempts yet" sub="Complete a practice test and your real band estimate will appear here." href="/practice/reading" cta="Try the sample reading test" /></div>
          ) : (
            <p className="mt-4 flex gap-2 rounded-2xl bg-emerald-50 p-3.5 text-sm leading-6 text-emerald-900">
              <TrendingUp size={17} className="mt-0.5 shrink-0" />
              Based on {stats.totalAttempts} saved attempt{stats.totalAttempts === 1 ? "" : "s"}.
            </p>
          )}
        </div>

        <div className="card p-6 lg:col-span-3">
          <SectionTitle href="/practice">Skill progress</SectionTitle>
          <div className="mt-5 space-y-5">
            {skills.map((s) => {
              const st = stats.bySkill[s.slug];
              return (
                <Link key={s.slug} href={s.href} className="group block">
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-semibold group-hover:text-emerald-800">{s.name}</span>
                    <span className="text-zinc-500">{st?.avgBand != null ? <>Band <b className="text-zinc-900">{st.avgBand.toFixed(1)}</b> · {st.attempts} attempts</> : "No attempts yet"}</span>
                  </div>
                  <div className="mt-2"><Progress value={st?.avgBand != null ? (st.avgBand / 9) * 100 : 0} bar={s.bar} /></div>
                </Link>
              );
            })}
          </div>
          <p className="mt-5 flex gap-2 rounded-2xl bg-amber-50 p-3.5 text-sm leading-6 text-amber-900">
            <Lightbulb size={17} className="mt-0.5 shrink-0 text-amber-600" />
            <span>Start with the sample reading test, then a Writing Task 2. Your weakest skill will be calculated from real attempts.</span>
          </p>
        </div>
      </section>

      <section className="grid gap-4 lg:grid-cols-5">
        <div className="card p-6 lg:col-span-3">
          <SectionTitle href="/study-plan">Suggested tasks</SectionTitle>
          <div className="mt-4"><TaskList /></div>
          <Link href="/study-plan" className="btn mt-4 bg-pine-900 text-white">View full study plan</Link>
        </div>
        <div className="card p-6 lg:col-span-2">
          <SectionTitle>Attempts this week</SectionTitle>
          <div className="mt-2"><WeekChart data={stats.last7Days} dark /></div>
          <div className="mt-4 flex gap-1" aria-label="14-day consistency">
            {stats.last14.map((on, i) => (
              <span key={i} title={on ? "Practiced" : "No attempt"} className={`h-3.5 flex-1 rounded-md ${on ? "bg-emerald-500" : "bg-zinc-200"}`} />
            ))}
          </div>
          <p className="mt-2 text-xs text-zinc-500">14-day consistency · {practiced} of 14 days with attempts</p>
        </div>
      </section>

      <section className="grid gap-4 lg:grid-cols-5">
        <div className="card p-6 lg:col-span-2">
          <SectionTitle href="/leaderboard">Leaderboard</SectionTitle>
          {leaders.length === 0 ? (
            <div className="mt-4"><EmptyState title="No learners yet" sub="Real XP rankings appear once learners sign up and practice." /></div>
          ) : (
            <ol className="mt-4 space-y-1.5">
              {leaders.map((u, i) => (
                <li key={u.id} className={`flex items-center gap-3 rounded-2xl p-2.5 ${profile && u.id === profile.id ? "bg-emerald-50 ring-1 ring-emerald-200" : ""}`}>
                  <span className={`grid h-8 w-8 place-items-center rounded-full text-sm font-black ${i < 3 ? "bg-amber-100 text-amber-800" : "bg-zinc-100"}`}>{i + 1}</span>
                  <span className="min-w-0 truncate font-medium">{u.name ?? u.email}{profile && u.id === profile.id ? " (you)" : ""}</span>
                  <span className="ml-auto shrink-0 text-sm text-zinc-500">{u.xp.toLocaleString()} XP</span>
                </li>
              ))}
            </ol>
          )}
        </div>
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-pine-950 to-emerald-800 p-6 text-white lg:col-span-3">
          <div className="hero-grid absolute inset-0" aria-hidden />
          <div className="relative">
            <span className="chip bg-amber-400 text-pine-950">FULL MOCK</span>
            <h2 className="mt-3 text-2xl font-black">Browse the mock catalog</h2>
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
