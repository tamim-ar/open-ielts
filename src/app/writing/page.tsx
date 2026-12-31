"use client";
import { useState } from "react";
import { Bot, CheckCircle2, Clock3, PenLine } from "lucide-react";
import { PageHead, Progress } from "@/components/ui";

const criteria = [
  ["Task Response", "Position, ideas, development"],
  ["Coherence & Cohesion", "Paragraphing, linking, flow"],
  ["Lexical Resource", "Range, precision, collocation"],
  ["Grammar Range & Accuracy", "Sentence variety, errors"],
];

export default function Writing() {
  const [text, setText] = useState("");
  const words = text.trim() ? text.trim().split(/\s+/).length : 0;
  const pct = Math.min(100, Math.round((words / 250) * 100));
  return (
    <div className="space-y-6">
      <PageHead title="Writing Task 2"
        sub="40 minutes · at least 250 words · AI feedback on all four criteria."
        action={<span className="chip bg-white px-3.5 py-2 ring-1 ring-zinc-200"><Clock3 size={14} className="text-amber-600" /> 40:00 in exam mode</span>} />
      <section className="grid gap-4 lg:grid-cols-5">
        <div className="space-y-4 lg:col-span-3">
          <div className="rounded-[2rem] bg-gradient-to-br from-amber-500 to-orange-500 p-6 text-white shadow-lg shadow-amber-500/25">
            <p className="chip bg-white/20 text-white ring-1 ring-white/30"><PenLine size={13} /> PROMPT · ORIGINAL, CC BY</p>
            <p className="mt-3 text-lg font-bold leading-8">
              Some people think university education should be free for all students.
              To what extent do you agree or disagree?
            </p>
          </div>
          <div className="card p-5">
            <label htmlFor="essay" className="text-sm font-bold">Your essay</label>
            <textarea id="essay" value={text} onChange={(e) => setText(e.target.value)} rows={14}
              className="input mt-2.5 resize-y leading-7" placeholder="Write at least 250 words…" />
            <div className="mt-4 flex flex-wrap items-center gap-3">
              <span className={`chip px-3.5 py-2 ${words >= 250 ? "bg-emerald-100 text-emerald-800" : "bg-zinc-100 text-zinc-700"}`}>
                {words >= 250 && <CheckCircle2 size={14} />} {words} words{words < 250 ? ` · need ${250 - words} more` : " · minimum reached"}
              </span>
              <span className="min-w-32 flex-1"><Progress value={pct} bar={words >= 250 ? "bg-emerald-500" : "bg-amber-500"} h="h-2" /></span>
              <button className="btn bg-pine-900 text-white"
                onClick={() => alert("AI scoring: add a free Gemini/Groq key or your own key in settings (scaffold).")}>
                <Bot size={16} /> Get AI feedback
              </button>
            </div>
          </div>
        </div>
        <aside className="space-y-4 lg:col-span-2">
          <div className="card p-6">
            <h2 className="font-extrabold">How you are scored</h2>
            <ul className="mt-4 space-y-3">
              {criteria.map(([name, desc]) => (
                <li key={name} className="rounded-2xl bg-zinc-50 p-3.5 ring-1 ring-zinc-100">
                  <p className="text-sm font-bold">{name}</p>
                  <p className="text-xs text-zinc-500">{desc}</p>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-sm leading-6 text-zinc-600">
              Feedback shows an overall band, a band per criterion, and sentence-level fixes with Bangla notes.
            </p>
          </div>
          <div className="card p-6">
            <h2 className="font-extrabold">Quick structure</h2>
            <ol className="mt-3 space-y-2 text-sm leading-6 text-zinc-600">
              <li><b className="text-zinc-900">Intro</b> — paraphrase + clear position</li>
              <li><b className="text-zinc-900">Body 1</b> — main idea, explain, example</li>
              <li><b className="text-zinc-900">Body 2</b> — second idea or counter-view</li>
              <li><b className="text-zinc-900">Conclusion</b> — restate position, no new ideas</li>
            </ol>
          </div>
        </aside>
      </section>
    </div>
  );
}
