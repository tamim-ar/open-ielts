"use client";
import Link from "next/link";
import { useState } from "react";
import { ArrowRight, BookOpenCheck, Clock3, Headphones, Mic, PenLine, Target } from "lucide-react";
import { drills, skills } from "@/lib/content";
import { DemoBadge, PageHead, Progress, SectionTitle } from "@/components/ui";

const filters = ["All", "Listening", "Reading", "Writing", "Speaking", "Drills"];
const icons = [Headphones, BookOpenCheck, PenLine, Mic];

export default function Practice() {
  const [filter, setFilter] = useState("All");
  const shownSkills = skills.filter((s) => filter === "All" || s.name === filter);
  const shownDrills = drills.filter((d) => filter === "All" || filter === "Drills" || d.skill === filter);
  return (
    <div className="space-y-8">
      <PageHead title="Practice library"
        sub="Every test free. Every drill unlimited. Practice mode with explanations, or exam mode with a timer."
        action={<DemoBadge />} />
      <div className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 sm:mx-0 sm:flex-wrap sm:px-0" role="tablist" aria-label="Filter practice">
        {filters.map((f) => (
          <button key={f} role="tab" aria-selected={filter === f} onClick={() => setFilter(f)}
            className={`chip shrink-0 px-4 py-2.5 text-sm transition ${filter === f ? "bg-pine-900 text-white shadow-lg" : "bg-white ring-1 ring-zinc-200 hover:ring-emerald-300"}`}>
            {f}
          </button>
        ))}
      </div>

      {shownSkills.length > 0 && (
        <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {shownSkills.map((s) => {
            const Icon = icons[skills.indexOf(s)];
            return (
              <Link key={s.slug} href={s.href} className="card card-hover group p-5">
                <div className="flex items-start justify-between">
                  <span className={`grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br ${s.grad} text-white shadow-lg`}><Icon size={22} /></span>
                  <span className={`chip ${s.color}`}>Band {s.band.toFixed(1)}</span>
                </div>
                <h2 className="mt-4 text-lg font-extrabold">{s.name}</h2>
                <p className="mt-1 text-sm leading-6 text-zinc-600">{s.desc}</p>
                <div className="mt-4"><Progress value={s.progress} bar={s.bar} h="h-2" /></div>
                <p className="mt-2.5 flex justify-between text-xs text-zinc-500">
                  <span>{s.tests} tests · free</span>
                  <span className="flex items-center gap-1 font-semibold text-emerald-700">Open <ArrowRight size={13} /></span>
                </p>
              </Link>
            );
          })}
        </section>
      )}

      <section className="card p-6">
        <SectionTitle>Question-type drills</SectionTitle>
        <p className="mt-1 text-sm text-zinc-600">Attack your weak type directly, with English + Bangla explanations. Accuracy shown is demo data.</p>
        <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {shownDrills.map((d) => (
            <Link key={d.name} href="/practice/reading"
              className="group rounded-3xl bg-zinc-50 p-4 ring-1 ring-zinc-100 transition hover:bg-emerald-50/70 hover:ring-emerald-200">
              <div className="flex items-start justify-between gap-2">
                <p className="font-bold leading-snug">{d.name}</p>
                <ArrowRight size={16} className="mt-0.5 shrink-0 text-zinc-400 transition group-hover:translate-x-0.5 group-hover:text-emerald-700" />
              </div>
              <p className="mt-2 flex flex-wrap gap-2 text-xs text-zinc-500">
                <span className="chip bg-white ring-1 ring-zinc-200">{d.skill}</span>
                <span className="chip bg-white ring-1 ring-zinc-200"><Clock3 size={12} /> {d.mins} min</span>
                <span className={`chip ${d.acc < 65 ? "bg-rose-100 text-rose-800" : "bg-emerald-100 text-emerald-800"}`}>
                  <Target size={12} /> {d.acc}% accuracy
                </span>
              </p>
              <div className="mt-3"><Progress value={d.acc} bar={d.acc < 65 ? "bg-rose-500" : "bg-emerald-500"} h="h-1.5" /></div>
            </Link>
          ))}
        </div>
        {shownDrills.length === 0 && <p className="mt-4 text-sm text-zinc-500">No drills for this filter yet — try the skill test above.</p>}
      </section>
    </div>
  );
}
