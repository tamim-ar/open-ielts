import Link from "next/link";
import { mocks } from "@/lib/content";
export default function Mock() {
  return (<div className="space-y-6">
    <div className="flex flex-wrap items-end justify-between gap-3">
      <div><h1 className="text-3xl font-black">Full mock tests</h1><p className="mt-1 text-zinc-600">Computer-delivered format · Listening + Reading + Writing + Speaking · unlimited attempts</p></div>
      <div className="flex gap-2"><span className="chip bg-[#0c2b26] px-4 py-2 text-white">Academic</span><span className="chip bg-white px-4 py-2 ring-1 ring-zinc-200">General Training</span></div>
    </div>
    <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">{mocks.map(m=>(
      <div key={m.n} className="card overflow-hidden">
        <div className="bg-gradient-to-br from-[#0c2b26] to-emerald-700 p-5 text-white">
          <p className="text-xs uppercase tracking-wide text-emerald-200">{m.type}</p>
          <p className="mt-1 text-xl font-black">{m.title}</p>
          <p className="text-sm text-emerald-100/90">{m.level} · {m.mins} min</p>
        </div>
        <div className="p-5">
          {m.done ? <p className="text-sm">✓ Completed · Best <b>Band {m.best?.toFixed(1)}</b></p> : <p className="text-sm text-zinc-600">Not attempted yet</p>}
          <Link href="/practice/reading" className="btn mt-4 w-full bg-amber-400 text-[#0c2b26]">{m.done?"Retake free":"Start free"}</Link>
        </div>
      </div>))}</section>
    <p className="text-sm text-zinc-500">Original tests written for Open IELTS (CC BY). New mocks added by community contributors after review.</p>
  </div>);
}
