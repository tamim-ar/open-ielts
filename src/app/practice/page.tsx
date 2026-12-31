import Link from "next/link";
import { skills, drills } from "@/lib/content";
export default function Practice() {
  return (<div className="space-y-6">
    <div><h1 className="text-3xl font-black">Practice library</h1><p className="mt-1 text-zinc-600">Every test free. Every drill unlimited. Practice mode or exam mode.</p></div>
    <div className="flex flex-wrap gap-2">{["All","Academic","General Training","Full mock","Part practice","Question-type drills"].map((c,i)=>(
      <span key={c} className={`chip px-4 py-2 ${i===0?"bg-[#0c2b26] text-white":"bg-white ring-1 ring-zinc-200"}`}>{c}</span>))}</div>
    <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">{skills.map(s=>(
      <Link key={s.slug} href={s.href} className="card p-5 transition hover:-translate-y-0.5 hover:shadow-lg">
        <span className={`chip ${s.color}`}>{s.icon} {s.name}</span>
        <p className="mt-3 text-sm text-zinc-600">{s.desc}</p>
        <p className="mt-4 font-bold">{s.tests} tests <span className="font-normal text-zinc-500">· free</span></p>
      </Link>))}</section>
    <section className="card p-6"><h2 className="font-bold">Question-type drills</h2>
      <p className="mt-1 text-sm text-zinc-600">Attack your weak type directly, with Bangla explanations.</p>
      <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{drills.map(d=>(
        <Link key={d} href="/practice/reading" className="flex items-center justify-between rounded-2xl bg-zinc-50 p-4 font-medium hover:bg-emerald-50">{d}<span>→</span></Link>))}</div>
    </section>
  </div>);
}
