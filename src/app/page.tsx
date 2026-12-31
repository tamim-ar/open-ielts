import Link from "next/link";
import { skills, tasks, week } from "@/lib/content";
export default function Home() {
  return (<div className="space-y-6">
    <section className="overflow-hidden rounded-[2rem] bg-[#0c2b26] p-6 text-white sm:p-10">
      <span className="chip bg-amber-400 text-[#0c2b26]">OPEN SOURCE · ৳0 FOREVER</span>
      <h1 className="mt-4 max-w-2xl text-4xl font-black leading-tight sm:text-5xl">IELTS practice without the paywall.</h1>
      <p className="mt-3 max-w-xl text-emerald-100/90">Unlimited mocks, drills, AI Writing &amp; Speaking feedback, vocabulary and grammar — with Bangla explanations. No coins. No locked tests. No premium.</p>
      <div className="mt-6 flex flex-wrap gap-3">
        <Link href="/dashboard" className="btn bg-amber-400 text-[#0c2b26]">Open dashboard</Link>
        <Link href="/practice/reading" className="btn bg-white/10 text-white ring-1 ring-white/30">Try a reading test</Link>
      </div>
      <div className="mt-8 grid max-w-lg grid-cols-3 gap-3 text-center">
        {[["300+","practice tests"],["240","vocab topics"],["52","grammar lessons"]].map(([n,l])=>(
          <div key={l} className="rounded-2xl bg-white/10 p-3"><p className="text-xl font-black">{n}</p><p className="text-xs text-emerald-100/80">{l}</p></div>))}
      </div>
    </section>
    <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {skills.map(s=>(<Link key={s.slug} href={s.href} className="card p-5 transition hover:-translate-y-0.5 hover:shadow-lg">
        <div className="flex items-start justify-between"><span className={`chip ${s.color}`}>{s.icon} {s.name}</span><span className="text-sm font-bold">Band {s.band.toFixed(1)}</span></div>
        <p className="mt-3 text-sm text-zinc-600">{s.desc}</p>
        <div className="mt-4 h-2 rounded-full bg-zinc-100"><div className={`h-2 rounded-full ${s.bar}`} style={{width:`${s.progress}%`}}/></div>
        <p className="mt-2 text-xs text-zinc-500">{s.tests} tests · {s.progress}% of goal</p>
      </Link>))}
    </section>
    <section className="grid gap-4 lg:grid-cols-5">
      <div className="card p-6 lg:col-span-3">
        <div className="flex items-center justify-between"><h2 className="font-bold">Today&apos;s tasks</h2><span className="chip bg-emerald-100 text-emerald-800">Study plan</span></div>
        <ul className="mt-4 space-y-3">{tasks.map(t=>(<li key={t.t} className="flex items-center gap-3 rounded-2xl bg-zinc-50 p-3">
          <span className={`grid h-7 w-7 shrink-0 place-items-center rounded-full text-sm ${t.done?"bg-emerald-500 text-white":"bg-white ring-1 ring-zinc-300"}`}>{t.done?"✓":""}</span>
          <span className="min-w-0"><span className={`block truncate font-medium ${t.done?"text-zinc-400 line-through":""}`}>{t.t}</span><span className="text-xs text-zinc-500">{t.meta}</span></span>
          <span className="ml-auto chip bg-amber-100 text-amber-800">+{t.xp} XP</span></li>))}</ul>
      </div>
      <div className="card p-6 lg:col-span-2">
        <h2 className="font-bold">This week</h2>
        <div className="mt-5 flex h-32 items-end gap-2">{week.map(w=>(<div key={w.d} className="flex flex-1 flex-col items-center gap-2">
          <div className="w-full rounded-t-xl bg-emerald-500/85" style={{height:`${Math.max(12,w.m*2.4)}px`}} title={`${w.m} min`}/>
          <span className="text-[11px] text-zinc-500">{w.d}</span></div>))}</div>
        <p className="mt-3 text-sm text-zinc-600">200 minutes practiced · 🔥 6-day streak</p>
      </div>
    </section>
  </div>);
}
