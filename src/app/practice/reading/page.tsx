"use client";
import { useState } from "react";
import { BookOpenCheck, CheckCircle2, Clock3, RotateCcw, XCircle } from "lucide-react";
import { sampleReading } from "@/lib/content";
import { Progress } from "@/components/ui";

export default function ReadingPractice() {
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const score = sampleReading.questions.filter((q, i) => answers[i] === q.answer).length;
  const answered = Object.keys(answers).length;

  return (
    <div className="space-y-6">
      <div className="fade-up flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="chip bg-emerald-100 text-emerald-800"><BookOpenCheck size={13} /> Reading · Sample test · Practice mode</p>
          <h1 className="mt-2.5 text-3xl font-black tracking-tight">{sampleReading.title}</h1>
        </div>
        <span className="chip bg-white px-3.5 py-2 ring-1 ring-zinc-200"><Clock3 size={14} className="text-emerald-700" /> {sampleReading.durationMin} min suggested</span>
      </div>

      <div className="card flex flex-wrap items-center gap-3 p-4">
        <span className="text-sm font-semibold">{answered}/{sampleReading.questions.length} answered</span>
        <span className="min-w-40 flex-1"><Progress value={(answered / sampleReading.questions.length) * 100} h="h-2" /></span>
        {submitted && <span className="chip bg-pine-900 px-3.5 py-2 text-white">Score {score}/{sampleReading.questions.length}</span>}
      </div>

      <div className="grid items-start gap-4 lg:grid-cols-2">
        <section className="card p-6 sm:p-8 lg:sticky lg:top-24">
          <h2 className="font-extrabold">Passage</h2>
          <p className="mt-3 text-[17px] leading-8 text-zinc-800">{sampleReading.passage}</p>
          <p className="mt-5 border-t border-zinc-100 pt-3 text-xs text-zinc-500">Original passage · CC BY 4.0 · written for Open IELTS</p>
        </section>

        <section className="space-y-4">
          {sampleReading.questions.map((q, i) => {
            const correct = answers[i] === q.answer;
            return (
              <fieldset key={i} className={`card p-5 ${submitted ? (correct ? "ring-1 ring-emerald-300" : "ring-1 ring-rose-300") : ""}`}>
                <legend className="float-left mb-3 w-full font-bold leading-6">
                  <span className="mr-2 inline-grid h-7 w-7 place-items-center rounded-full bg-pine-900 text-sm text-amber-300">{i + 1}</span>
                  {q.prompt}
                </legend>
                <div className="clear-both space-y-2">
                  {q.options.map((o) => {
                    const selected = answers[i] === o;
                    return (
                      <label key={o} className={`flex cursor-pointer items-center gap-3 rounded-2xl border p-3.5 text-sm transition ${selected ? "border-emerald-600 bg-emerald-50 font-semibold" : "border-zinc-200 hover:border-emerald-300 hover:bg-emerald-50/50"}`}>
                        <input type="radio" name={`q${i}`} checked={selected} disabled={submitted}
                          onChange={() => setAnswers({ ...answers, [i]: o })} className="h-4 w-4 accent-emerald-700" />
                        {o}
                      </label>
                    );
                  })}
                </div>
                {submitted && (
                  <p className={`mt-3.5 flex gap-2 rounded-2xl p-3.5 text-sm leading-6 ${correct ? "bg-emerald-50 text-emerald-900" : "bg-rose-50 text-rose-900"}`}>
                    {correct ? <CheckCircle2 size={17} className="mt-0.5 shrink-0" /> : <XCircle size={17} className="mt-0.5 shrink-0" />}
                    <span>
                      <b>{correct ? "Correct. " : `Answer: ${q.answer}. `}</b>{q.explanation}{" "}
                      <span className="text-zinc-600">{q.explanationBn}</span>
                    </span>
                  </p>
                )}
              </fieldset>
            );
          })}
          <div className="flex flex-wrap items-center gap-3">
            {!submitted ? (
              <button onClick={() => setSubmitted(true)} disabled={answered === 0} className="btn bg-pine-900 px-6 py-3 text-white">
                Submit answers
              </button>
            ) : (
              <>
                <p className="text-lg font-black">Score: {score}/{sampleReading.questions.length}</p>
                <button onClick={() => { setAnswers({}); setSubmitted(false); }} className="btn bg-white ring-1 ring-zinc-300">
                  <RotateCcw size={15} /> Try again
                </button>
              </>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
