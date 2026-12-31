import Link from "next/link";
import { CalendarDays, Check, Flame, Snowflake, Target } from "lucide-react";
import { DemoBadge, PageHead, Progress, SectionTitle, TaskList } from "@/components/ui";

const days = [
  { d: "Today", t: "Writing Task 2 · Speaking Part 2", mins: 45, dot: "bg-emerald-500", state: "current" },
  { d: "Tomorrow", t: "Listening Parts 3–4 · Map labelling", mins: 35, dot: "bg-sky-500", state: "" },
  { d: "Day 3", t: "Reading full test · TFNG drill", mins: 60, dot: "bg-emerald-500", state: "" },
  { d: "Day 4", t: "Writing Task 1 charts · Vocab review", mins: 40, dot: "bg-amber-500", state: "" },
  { d: "Day 5", t: "Speaking Parts 1–3 · AI partner", mins: 30, dot: "bg-rose-500", state: "" },
  { d: "Day 6", t: "Full mock test", mins: 165, dot: "bg-pine-900", state: "mock" },
  { d: "Day 7", t: "Review mistakes · Grammar: articles", mins: 30, dot: "bg-violet-500", state: "" },
];

export default function StudyPlan() {
  return (
    <div className="space-y-6">
      <PageHead title="Study plan"
        sub="Built from your diagnostic, target band 7.5, exam in 42 days, 30 minutes a day. Weak skills get more time."
        action={<DemoBadge />} />
      <section className="grid gap-4 sm:grid-cols-3">
        {[
          { icon: Target, k: "Target band", v: "7.5", s: "Now 6.5 · +1.0 to go" },
          { icon: CalendarDays, k: "Exam countdown", v: "42 days", s: "6 weeks of plan left" },
          { icon: Flame, k: "Streak", v: "6 days", s: "Best 12 · keep today alive" },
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
          <SectionTitle>This week</SectionTitle>
          <ol className="relative mt-6 space-y-1 before:absolute before:bottom-4 before:left-[13px] before:top-2 before:w-0.5 before:bg-zinc-200">
            {days.map((day) => (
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
                  <span className="chip ml-auto bg-white ring-1 ring-zinc-200">{day.mins} min</span>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div className="space-y-4 lg:col-span-2">
          <div className="card p-6">
            <SectionTitle>Daily goal</SectionTitle>
            <p className="mt-3 text-4xl font-black">18<span className="text-base font-medium text-zinc-500"> / 30 min</span></p>
            <div className="mt-3"><Progress value={60} h="h-3" /></div>
            <ul className="mt-4 space-y-2 text-sm text-zinc-600">
              <li className="flex justify-between"><span>Questions</span><b className="text-zinc-900">14 / 20</b></li>
              <li className="flex justify-between"><span>Tasks</span><b className="text-zinc-900">2 / 3</b></li>
              <li className="flex items-center gap-1.5"><Snowflake size={15} className="text-sky-500" /> 1 streak freeze available</li>
            </ul>
          </div>
          <div className="card p-6">
            <SectionTitle href="/practice">Today</SectionTitle>
            <div className="mt-4"><TaskList compact /></div>
            <Link href="/mock" className="btn mt-4 w-full bg-pine-900 text-white">Preview Saturday&apos;s mock</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
