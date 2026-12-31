import Link from "next/link";
import { skills } from "@/lib/content";
export default function Practice() {
  return (<div><h1 className="text-2xl font-bold">Practice</h1>
    <div className="mt-6 grid gap-4 sm:grid-cols-2">{skills.map(s => (
      <Link key={s.slug} href={s.href} className="rounded-xl border p-5 hover:shadow"><h2 className="font-semibold">{s.name}</h2><p className="text-sm text-zinc-600">{s.desc}</p></Link>))}
    </div></div>);
}
