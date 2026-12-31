"use client";
import Link from "next/link";
import { useState } from "react";
import { CheckCircle2, Clock3, MonitorPlay, Play, RotateCcw } from "lucide-react";
import { mocks } from "@/lib/content";
import { DemoBadge, PageHead, Progress } from "@/components/ui";

export default function Mock() {
  const [type, setType] = useState<"Academic" | "General Training">("Academic");
  const shown = mocks.filter((m) => m.type === type);
  return (
    <div className="space-y-6">
      <PageHead title="Full mock tests"
        sub="Computer-delivered format · Listening + Reading + Writing + Speaking · unlimited attempts, instant band estimate."
        action={
          <div className="flex items-center gap-2">
            <DemoBadge />
            <div className="flex rounded-full bg-white p-1 ring-1 ring-zinc-200" role="tablist" aria-label="Exam type">
              {(["Academic", "General Training"] as const).map((t) => (
                <button key={t} role="tab" aria-selected={type === t} onClick={() => setType(t)}
                  className={`chip px-4 py-2 text-sm transition ${type === t ? "bg-pine-900 text-white" : "text-zinc-600 hover:text-zinc-900"}`}>{t}</button>
              ))}
            </div>
          </div>
        } />
      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {shown.map((m, i) => (
          <article key={m.n} className="card card-hover fade-up overflow-hidden" style={{ animationDelay: `${i * 60}ms` }}>
            <div className={`relative bg-gradient-to-br ${m.grad} p-5 text-white`}>
              <MonitorPlay className="absolute right-4 top-4 opacity-30" size={34} />
              <p className="text-[11px] font-bold uppercase tracking-[.14em] text-white/75">{m.type}</p>
              <p className="mt-1 text-xl font-black">{m.title}</p>
              <p className="mt-1 flex items-center gap-1.5 text-sm text-white/85"><Clock3 size={14} /> {m.mins} min · {m.level}</p>
            </div>
            <div className="p-5">
              {m.done ? (
                <p className="flex items-center gap-1.5 text-sm"><CheckCircle2 size={16} className="text-emerald-600" /> Completed · Best <b>Band {m.best?.toFixed(1)}</b></p>
              ) : m.progress > 0 ? (
                <div>
                  <p className="flex justify-between text-sm"><span>In progress</span><b>{m.progress}%</b></p>
                  <div className="mt-2"><Progress value={m.progress} bar="bg-amber-500" h="h-2" /></div>
                </div>
              ) : (
                <p className="text-sm text-zinc-600">Not attempted yet</p>
              )}
              <div className="mt-3 flex gap-1.5 text-[11px] font-semibold text-zinc-500">
                {["Listening", "Reading", "Writing", "Speaking"].map((s) => (
                  <span key={s} className="rounded-full bg-zinc-100 px-2 py-1">{s}</span>
                ))}
              </div>
              <Link href="/practice/reading" className="btn mt-4 w-full bg-amber-400 text-pine-950">
                {m.done ? <><RotateCcw size={15} /> Retake free</> : <><Play size={15} /> {m.progress > 0 ? "Continue free" : "Start free"}</>}
              </Link>
            </div>
          </article>
        ))}
      </section>
      <p className="text-sm leading-6 text-zinc-500">
        Original tests written for Open IELTS (CC BY) — never copied from books. New mocks are added by community
        contributors after review. Progress and best bands above are demo data.
      </p>
    </div>
  );
}
