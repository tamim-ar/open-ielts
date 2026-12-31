"use client";
import { useState } from "react";
import { sampleReading } from "@/lib/content";
export default function ReadingPractice() {
  const [answers, setAnswers] = useState<Record<number,string>>({});
  const [submitted, setSubmitted] = useState(false);
  const score = sampleReading.questions.filter((q,i) => answers[i] === q.answer).length;
  return (<div className="grid gap-8 lg:grid-cols-2">
    <section><h1 className="text-2xl font-bold">{sampleReading.title}</h1>
      <p className="mt-4 leading-7">{sampleReading.passage}</p>
      <p className="mt-3 text-xs text-zinc-500">Original passage · CC BY 4.0 · {sampleReading.durationMin} min</p></section>
    <section className="space-y-6">{sampleReading.questions.map((q,i) => (
      <div key={i} className="rounded-xl border p-4"><p className="font-medium">{i+1}. {q.prompt}</p>
        <div className="mt-2 space-y-1">{q.options.map(o => (
          <label key={o} className="flex gap-2 text-sm"><input type="radio" name={`q${i}`} checked={answers[i]===o} onChange={() => setAnswers({...answers,[i]:o})} />{o}</label>))}
        </div>
        {submitted && <p className={`mt-2 text-sm ${answers[i]===q.answer ? "text-emerald-700" : "text-red-700"}`}>{answers[i]===q.answer ? "Correct. " : `Answer: ${q.answer}. `}{q.explanation} <span className="text-zinc-500">{q.explanationBn}</span></p>}
      </div>))}
      <button onClick={() => setSubmitted(true)} className="rounded bg-zinc-900 px-4 py-2 text-white">Submit</button>
      {submitted && <p className="font-semibold">Score: {score}/{sampleReading.questions.length}</p>}
    </section></div>);
}
