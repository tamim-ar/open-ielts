import Link from "next/link";
import { skills } from "@/lib/content";
export default function Home() {
  return (<div>
    <h1 className="text-4xl font-bold">IELTS practice. Free. Unlimited. Open source.</h1>
    <p className="mt-3 max-w-2xl text-zinc-600">Full mocks, question-type drills, AI Writing &amp; Speaking feedback, vocabulary and grammar — with Bangla explanations. No paywall, no coins, no locked tests.</p>
    <div className="mt-6 flex gap-3"><Link href="/practice/reading" className="rounded bg-zinc-900 px-4 py-2 text-white">Start free practice</Link><Link href="/dashboard" className="rounded border px-4 py-2">Dashboard</Link></div>
    <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{skills.map(s => (
      <Link key={s.slug} href={s.href} className="rounded-xl border p-5 hover:shadow"><h2 className="font-semibold">{s.name}</h2><p className="mt-1 text-sm text-zinc-600">{s.desc}</p></Link>))}
    </div>
  </div>);
}
