import Link from "next/link";
import { skills, tasks, week, leaders } from "@/lib/content";
export default function Dashboard() {
  return (<div className="space-y-6">
    <div className="flex flex-wrap items-end justify-between gap-3">
      <div><p className="text-sm text-zinc-500">Assalamu alaikum 👋</p><h1 className="text-3xl font-black">Your IELTS dashboard</h1></div>
      <span className="chip bg-white ring-1 ring-zinc-200">📅 Exam in 42 days</span>
    </div>
    <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {[["Estimated band","6.5","Target 7.5"],["Streak","🔥 6 days","Best 12"],["XP","1,240","Level 5"],["Rank","#128","Bronze league"]].map(([k,v,s])=>(
        <div key={k} className="card p-5"><p className="text-xs font-semibold uppercase tracking-wide text-zinc-500">{k}</p><p className="mt-1 text-2xl font-black">{v}</p><p className="text-sm text-zinc-500">{s}</p></div>))}
    </section>
    <section className="grid gap-4 lg:grid-cols-5">
      <div className="card p-6 lg:col-span-3">
        <h2 className="font-bold">Skill progress</h2>
        <div className="mt-4 space-y-4">{skills.map(s=>(<div key={s.slug}>
          <div className="flex justify-between text-sm"><span>{s.icon} {s.name}</span><b>Band {s.band.toFixed(1)}</b></div>
          <div className="mt-1.5 h-2.5 rounded-full bg-zinc-100"><div className={`h-2.5 rounded-full ${s.bar}`} style={{width:`${s.progress}%`}}/></div>
        </div>))}</div>
        <p className="mt-4 rounded-2xl bg-amber-50 p-3 text-sm text-amber-900">💡 Weakest skill: <b>Writing (6.0)</b>. One Task 2 today moves you closest to 7.5.</p>
      </div>
      <div className="card p-6 lg:col-span-2">
        <h2 className="font-bold">Practice minutes</h2>
        <div className="mt-5 flex h-32 items-end gap-2">{week.map(w=>(<div key={w.d} className="flex flex-1 flex-col items-center gap-2">
          <div className="w-full rounded-t-xl bg-[#0c2b26]" style={{height:`${Math.max(12,w.m*2.4)}px`}}/><span className="text-[11px] text-zinc-500">{w.d}</span></div>))}</div>
        <div className="mt-4 flex gap-1">{Array.from({length:14}).map((_,i)=>(<span key={i} className={`h-3 flex-1 rounded ${i<9?"bg-emerald-500":"bg-zinc-200"}`}/>))}</div>
        <p className="mt-2 text-xs text-zinc-500">14-day consistency</p>
      </div>
    </section>
    <section className="grid gap-4 lg:grid-cols-5">
      <div className="card p-6 lg:col-span-3"><h2 className="font-bold">Today&apos;s tasks</h2>
        <ul className="mt-4 space-y-3">{tasks.map(t=>(<li key={t.t} className="flex items-center gap-3 rounded-2xl bg-zinc-50 p-3">
          <span className={`grid h-7 w-7 place-items-center rounded-full text-sm ${t.done?"bg-emerald-500 text-white":"bg-white ring-1 ring-zinc-300"}`}>{t.done?"✓":""}</span>
          <span className="min-w-0"><span className="block truncate font-medium">{t.t}</span><span className="text-xs text-zinc-500">{t.meta}</span></span>
          <span className="ml-auto chip bg-amber-100 text-amber-800">+{t.xp} XP</span></li>))}</ul>
        <Link href="/study-plan" className="btn mt-4 bg-[#0c2b26] text-white">View full study plan</Link>
      </div>
      <div className="card p-6 lg:col-span-2"><h2 className="font-bold">Leaderboard</h2>
        <ol className="mt-4 space-y-2">{leaders.map(([n,b,x],i)=>(<li key={n as string} className={`flex items-center gap-3 rounded-2xl p-2.5 ${n==="You"?"bg-emerald-50 ring-1 ring-emerald-200":""}`}>
          <span className="w-6 text-center font-black">{i+1}</span><span className="font-medium">{n}</span>
          <span className="ml-auto text-sm text-zinc-500">Band {b} · {x} XP</span></li>))}</ol>
      </div>
    </section>
  </div>);
}
