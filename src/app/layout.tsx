import "./globals.css";
import Link from "next/link";
import { AuthButton } from "@/components/auth-button";
export const metadata = { title: "Open IELTS — free unlimited practice", description: "Open-source IELTS practice: mocks, drills, AI feedback, Bangla explanations. Free forever." };
const nav: [string,string,string][] = [
  ["Overview","/dashboard","◎"],["Study Plan","/study-plan","▦"],["Full Mock","/mock","◉"],
  ["Practice","/practice","✎"],["Writing","/writing","✒"],["Speaking","/speaking","🎙"],
  ["Vocabulary","/vocabulary","Aa"],["Leaderboard","/leaderboard","♛"],["Resources","/resources","▤"],["Contribute","/contribute","＋"],
];
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (<html lang="en"><body>
    <div className="mx-auto flex min-h-screen max-w-[1400px]">
      <aside className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col bg-[#0c2b26] p-5 text-white lg:flex">
        <Link href="/" className="flex items-center gap-3">
          <span className="grid h-11 w-11 place-items-center rounded-2xl bg-amber-400 text-lg font-black text-[#0c2b26]">O</span>
          <span><span className="block font-bold leading-tight">Open IELTS</span><span className="text-xs text-emerald-200/80">Free · Unlimited · Open</span></span>
        </Link>
        <nav className="mt-8 space-y-1 text-sm">
          {nav.map(([n,h,icon]) => <Link key={h} href={h} className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-emerald-50/90 hover:bg-white/10"><span className="w-5 text-center">{icon}</span>{n}</Link>)}
        </nav>
        <div className="mt-auto rounded-2xl bg-white/10 p-4">
          <p className="text-xs uppercase tracking-wide text-emerald-200">Daily goal</p>
          <p className="mt-1 font-semibold">18 / 30 min</p>
          <div className="mt-2 h-2 rounded-full bg-white/20"><div className="h-2 w-3/5 rounded-full bg-amber-400" /></div>
          <p className="mt-2 text-xs text-emerald-100/80">🔥 6-day streak · 1,240 XP</p>
        </div>
      </aside>
      <div className="min-w-0 flex-1">
        <header className="sticky top-0 z-10 border-b border-zinc-200/70 bg-[#f6f7f4]/90 backdrop-blur">
          <div className="flex items-center gap-3 px-4 py-3 sm:px-8">
            <Link href="/" className="font-bold lg:hidden">Open IELTS</Link>
            <span className="chip bg-emerald-100 text-emerald-800">FREE FOREVER</span>
            <span className="chip hidden bg-amber-100 text-amber-800 sm:inline-flex">Target Band 7.5</span>
            <div className="ml-auto flex items-center gap-2">
              <Link href="/mock" className="btn bg-[#0c2b26] text-white">Start mock</Link>
              <AuthButton />
            </div>
          </div>
          <nav className="flex gap-1 overflow-x-auto px-4 pb-2 text-sm lg:hidden">
            {nav.map(([n,h]) => <Link key={h} href={h} className="whitespace-nowrap rounded-full bg-white px-3 py-1.5">{n}</Link>)}
          </nav>
        </header>
        <main className="px-4 py-6 sm:px-8 sm:py-8">{children}</main>
        <footer className="px-8 pb-8 text-xs text-zinc-500">Not affiliated with IELTS, British Council, IDP or Cambridge. Original content CC BY · Code MIT.</footer>
      </div>
    </div>
  </body></html>);
}
