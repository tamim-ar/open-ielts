import Link from "next/link";
import {
  ArrowRight, BookOpenCheck, Bot, CalendarRange, Check, Flame, Headphones, Languages,
  Mic, MonitorPlay, PenLine, Sparkles, Target, Trophy, Wallet,
} from "lucide-react";
import { skills } from "@/lib/content";
import { BandGauge, EmptyState, Progress, SectionTitle, TaskList, WeekChart } from "@/components/ui";
import { getCurrentProfile } from "@/lib/profile";
import { getUserStats } from "@/lib/stats";
import { GITHUB_ISSUES, StarOnGithub } from "@/components/github";
export const dynamic = "force-dynamic";

const skillIcons = [Headphones, BookOpenCheck, PenLine, Mic];
const features = [
  { icon: MonitorPlay, title: "Unlimited full mocks", desc: "Computer-delivered format, all 4 skills, retake as often as you like.", href: "/mock" },
  { icon: Bot, title: "AI Writing & Speaking feedback", desc: "Criterion-by-criterion bands with sentence-level fixes — free or your own key.", href: "/writing" },
  { icon: Languages, title: "Bangla explanations", desc: "Every answer explained in English and Bangla, so mistakes actually teach you.", href: "/practice/reading" },
  { icon: CalendarRange, title: "Personal study plan", desc: "Built from your diagnostic, target band, exam date and daily minutes.", href: "/study-plan" },
  { icon: Trophy, title: "XP, streaks & leagues", desc: "Earn XP by practicing — never by paying. Climb from Bronze to Diamond.", href: "/leaderboard" },
  { icon: Wallet, title: "৳0 forever, open source", desc: "No coins, no locked tests, no premium. Code MIT, content CC BY.", href: "/contribute" },
];
const steps = [
  ["1", "Take a free diagnostic", "A short check across all four skills finds your starting band."],
  ["2", "Follow your daily plan", "Small tasks target your weakest question types first."],
  ["3", "Mock, review, repeat", "Full mocks with explanations until exam day feels easy."],
];
const faqs = [
  ["Is it really free?", "Yes — practice, mocks and drills are unlimited at ৳0. AI scoring runs on free tiers or your own free API key, so there is no paywall to remove later."],
  ["Are the tests original?", "Yes. Every passage, prompt and question is written for Open IELTS under CC BY, or linked from official sources — never copied from books."],
  ["Can I practice without an account?", "Guests can browse and try practice freely. A free account saves progress, streaks, XP and your study plan."],
  ["Academic or General Training?", "Both. Pick your exam type in your profile and the plan, mocks and drills adapt."],
];

export default async function Home() {
  const profile = await getCurrentProfile();
  const stats = await getUserStats(profile?.id);
  return (
    <div className="space-y-10">
      <section className="fade-up relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-pine-950 via-pine-900 to-emerald-800 p-6 text-white shadow-2xl shadow-pine-900/25 sm:p-10">
        <div className="hero-grid absolute inset-0" aria-hidden />
        <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(251,191,36,.25),transparent_70%)]" aria-hidden />
        <div className="absolute -bottom-32 left-1/3 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(52,211,153,.25),transparent_70%)]" aria-hidden />
        <div className="relative grid items-center gap-10 lg:grid-cols-5">
          <div className="lg:col-span-3">
            <span className="chip bg-amber-400 text-pine-950"><Sparkles size={13} /> OPEN SOURCE · ৳0 FOREVER</span>
            <h1 className="mt-5 text-4xl font-black leading-[1.05] tracking-tight sm:text-6xl">
              IELTS practice<br />without the <span className="bg-gradient-to-r from-amber-300 to-amber-500 bg-clip-text text-transparent">paywall.</span>
            </h1>
            <p className="mt-4 max-w-xl text-base leading-7 text-emerald-100/90 sm:text-lg">
              Unlimited mocks, question-type drills, AI Writing &amp; Speaking feedback, vocabulary and grammar —
              with Bangla explanations. No coins. No locked tests. No premium.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="/dashboard" className="btn bg-amber-400 px-6 py-3 text-pine-950 shadow-lg shadow-amber-500/30">Open dashboard <ArrowRight size={16} /></Link>
              <Link href="/practice/reading" className="btn bg-white/10 px-6 py-3 text-white ring-1 ring-white/30">Try a reading test</Link>
              <StarOnGithub className="btn bg-white px-6 py-3 text-zinc-900" />
            </div>
            <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm text-emerald-100/85">
              {["No card required", "Guest practice", "Academic + General"].map((t) => (
                <li key={t} className="flex items-center gap-1.5"><Check size={15} className="text-amber-300" />{t}</li>
              ))}
            </ul>
            <div className="mt-8 grid max-w-lg grid-cols-3 gap-3 text-center">
              {[["4", "skills"], ["12", "drill types"], ["৳0", "forever"]].map(([n, l]) => (
                <div key={l} className="rounded-2xl bg-white/10 p-3.5 ring-1 ring-white/10">
                  <p className="text-2xl font-black">{n}</p><p className="text-xs text-emerald-100/80">{l}</p>
                </div>
              ))}
            </div>
            <p className="mt-3 text-[11px] text-emerald-100/60">Original content is added by contributors after review.</p>
          </div>
          <div className="relative hidden lg:col-span-2 lg:block">
            <div className="animate-float rounded-[2rem] bg-white p-6 text-zinc-900 shadow-2xl">
              <div className="flex items-center justify-between">
                <p className="font-extrabold">Your band journey</p>
              </div>
              <div className="mt-2"><BandGauge band={stats.avgBand} target={profile?.targetBand ?? null} /></div>
              <div className="mt-4 space-y-3">
                {skills.map((s) => (
                  <div key={s.slug} className="flex items-center gap-3 text-sm">
                    <span className="w-20 font-medium">{s.name}</span>
                    <span className="flex-1"><Progress value={stats.bySkill[s.slug]?.avgBand != null ? (stats.bySkill[s.slug]!.avgBand! / 9) * 100 : 0} bar={s.bar} h="h-2" /></span>
                    <b>{stats.bySkill[s.slug]?.avgBand != null ? stats.bySkill[s.slug]!.avgBand!.toFixed(1) : "—"}</b>
                  </div>
                ))}
              </div>
              {profile ? (
                <p className="mt-4 flex items-center gap-2 rounded-2xl bg-amber-50 p-3 text-sm text-amber-900">
                  <Flame size={16} className="shrink-0 text-orange-500" /> {profile.streakDays}-day streak · {profile.xp.toLocaleString()} XP · {stats.totalAttempts} attempts
                </p>
              ) : (
                <Link href="/auth/sign-up" className="mt-4 block rounded-2xl bg-amber-50 p-3 text-sm font-semibold text-amber-900">No attempts yet — create a free account to track your progress →</Link>
              )}
            </div>
          </div>
        </div>
      </section>

      <section>
        <SectionTitle href="/practice" linkLabel="Practice library">Four skills, zero locks</SectionTitle>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {skills.map((s, i) => {
            const Icon = skillIcons[i];
            return (
              <Link key={s.slug} href={s.href} className="card card-hover fade-up group p-5" style={{ animationDelay: `${i * 70}ms` }}>
                <div className="flex items-start justify-between">
                  <span className={`grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br ${s.grad} text-white shadow-lg`}><Icon size={22} /></span>
                  <span className="chip bg-zinc-100 text-zinc-700">{stats.bySkill[s.slug]?.attempts ? `${stats.bySkill[s.slug]!.attempts} attempts` : "No attempts yet"}</span>
                </div>
                <h3 className="mt-4 text-lg font-extrabold">{s.name}</h3>
                <p className="mt-1 text-sm leading-6 text-zinc-600">{s.desc}</p>
                <div className="mt-4"><Progress value={stats.bySkill[s.slug]?.avgBand != null ? (stats.bySkill[s.slug]!.avgBand! / 9) * 100 : 0} bar={s.bar} h="h-2" /></div>
                <p className="mt-2.5 flex justify-between text-xs text-zinc-500">
                  <span>Free · unlimited</span>
                  <span className="font-semibold text-emerald-700 group-hover:underline">Start →</span>
                </p>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="grid gap-4 lg:grid-cols-5">
        <div className="card p-6 lg:col-span-3">
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-lg font-extrabold">Suggested tasks</h2>
            <Link href="/study-plan" className="chip bg-emerald-100 text-emerald-800">Study plan</Link>
          </div>
          <div className="mt-4"><TaskList /></div>
        </div>
        <div className="card p-6 lg:col-span-2">
          <div className="flex items-center justify-between"><h2 className="text-lg font-extrabold">Attempts this week</h2></div>
          <div className="mt-3"><WeekChart data={stats.last7Days} /></div>
          <p className="mt-2 flex items-center gap-2 text-sm text-zinc-600">
            <Target size={15} className="text-emerald-700" /> {stats.totalAttempts} attempts total · <Flame size={15} className="text-orange-500" /> {profile?.streakDays ?? 0}-day streak
          </p>
        </div>
      </section>

      <section>
        <SectionTitle>Everything a paid platform has — free</SectionTitle>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {features.map(({ icon: Icon, title, desc, href }) => (
            <Link key={title} href={href} className="card card-hover group p-6">
              <span className="grid h-11 w-11 place-items-center rounded-2xl bg-pine-900 text-amber-300"><Icon size={20} /></span>
              <h3 className="mt-4 font-extrabold">{title}</h3>
              <p className="mt-1.5 text-sm leading-6 text-zinc-600">{desc}</p>
              <span className="mt-3 inline-block text-sm font-semibold text-emerald-700 group-hover:underline">Explore →</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="rounded-[2.5rem] bg-pine-950 p-6 text-white sm:p-10">
        <h2 className="text-2xl font-black tracking-tight">How it works</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {steps.map(([n, t, d]) => (
            <div key={n} className="rounded-3xl bg-white/[.07] p-6 ring-1 ring-white/10">
              <span className="grid h-10 w-10 place-items-center rounded-full bg-amber-400 font-black text-pine-950">{n}</span>
              <h3 className="mt-4 font-extrabold">{t}</h3>
              <p className="mt-1.5 text-sm leading-6 text-emerald-100/80">{d}</p>
            </div>
          ))}
        </div>
        <Link href="/auth/sign-up" className="btn mt-7 bg-amber-400 px-6 py-3 text-pine-950">Create free account <ArrowRight size={16} /></Link>
      </section>

      <section className="grid gap-4 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <h2 className="text-2xl font-black tracking-tight">Questions, answered</h2>
          <p className="mt-2 leading-7 text-zinc-600">Built in the open by learners and teachers. If something is missing, you can contribute it.</p>
          <div className="mt-4 flex flex-wrap gap-2">
            <Link href="/contribute" className="btn bg-pine-900 text-white">Contribute content</Link>
            <StarOnGithub className="btn bg-white text-zinc-900 ring-1 ring-zinc-200" />
            <a href={GITHUB_ISSUES} target="_blank" rel="noopener noreferrer" className="btn bg-white text-zinc-900 ring-1 ring-zinc-200">Open an issue</a>
          </div>
        </div>
        <div className="space-y-3 lg:col-span-3">
          {faqs.map(([q, a]) => (
            <details key={q} className="card group p-5 open:ring-1 open:ring-emerald-200">
              <summary className="cursor-pointer list-none font-bold marker:hidden">{q}<span className="float-right text-emerald-700 transition group-open:rotate-45">+</span></summary>
              <p className="mt-2.5 text-sm leading-6 text-zinc-600">{a}</p>
            </details>
          ))}
        </div>
      </section>
    </div>
  );
}
