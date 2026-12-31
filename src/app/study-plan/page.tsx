import { tasks } from "@/lib/content";
const days=[["Today","Writing Task 2 · Speaking Part 2","bg-emerald-500"],["Tomorrow","Listening Parts 3–4 · Map labelling","bg-sky-500"],["Day 3","Reading full test · TFNG drill","bg-emerald-500"],["Day 4","Writing Task 1 charts · Vocab review","bg-amber-500"],["Day 5","Speaking Parts 1–3 · AI partner","bg-rose-500"],["Day 6","Full mock test","bg-[#0c2b26]"],["Day 7","Review mistakes · Grammar: articles","bg-violet-500"]];
export default function StudyPlan(){return(<div className="space-y-6">
  <div><h1 className="text-3xl font-black">Study plan</h1><p className="mt-1 text-zinc-600">Built from your diagnostic, target band 7.5, exam in 42 days, 30 min/day.</p></div>
  <section className="grid gap-4 lg:grid-cols-5">
    <div className="card p-6 lg:col-span-3"><h2 className="font-bold">This week</h2>
      <ol className="mt-4 space-y-3">{days.map(([d,t,c])=>(<li key={d} className="flex gap-3 rounded-2xl bg-zinc-50 p-4">
        <span className={`mt-1 h-3 w-3 shrink-0 rounded-full ${c}`}/><span><b>{d}</b><span className="block text-sm text-zinc-600">{t}</span></span></li>))}</ol></div>
    <div className="space-y-4 lg:col-span-2">
      <div className="card p-6"><h2 className="font-bold">Daily goal</h2><p className="mt-2 text-3xl font-black">18<span className="text-base text-zinc-500"> / 30 min</span></p>
        <div className="mt-3 h-3 rounded-full bg-zinc-100"><div className="h-3 w-3/5 rounded-full bg-emerald-500"/></div>
        <p className="mt-2 text-sm text-zinc-600">20 questions · 3 tasks · 🔥 streak freeze available</p></div>
      <div className="card p-6"><h2 className="font-bold">Today</h2><ul className="mt-3 space-y-2 text-sm">
        {tasks.map(t=>(<li key={t.t} className="flex gap-2"><span>{t.done?"✅":"⬜"}</span><span className={t.done?"text-zinc-400 line-through":""}>{t.t}</span></li>))}</ul></div>
    </div>
  </section></div>);}
