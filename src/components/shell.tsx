"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard, CalendarRange, MonitorPlay, Dumbbell, PenLine, Mic, BookA,
  Trophy, LibraryBig, HeartHandshake, UserRound, ShieldCheck, Search, Flame, Zap, Target, Play,
} from "lucide-react";
import { AuthButton } from "@/components/auth-button";

const nav = [
  { name: "Overview", href: "/dashboard", icon: LayoutDashboard },
  { name: "Study Plan", href: "/study-plan", icon: CalendarRange },
  { name: "Full Mock", href: "/mock", icon: MonitorPlay },
  { name: "Practice", href: "/practice", icon: Dumbbell },
  { name: "Writing", href: "/writing", icon: PenLine },
  { name: "Speaking", href: "/speaking", icon: Mic },
  { name: "Vocabulary", href: "/vocabulary", icon: BookA },
  { name: "Leaderboard", href: "/leaderboard", icon: Trophy },
  { name: "Resources", href: "/resources", icon: LibraryBig },
  { name: "Contribute", href: "/contribute", icon: HeartHandshake },
  { name: "Profile", href: "/profile", icon: UserRound },
  { name: "Admin", href: "/admin", icon: ShieldCheck },
];
const mobileNav = [nav[0], nav[2], nav[3], nav[4], nav[6]];

function Logo({ dark = false }: { dark?: boolean }) {
  return (
    <Link href="/" className="flex items-center gap-3">
      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-amber-300 to-amber-500 text-lg font-black text-pine-900 shadow-lg shadow-amber-500/25">O</span>
      <span>
        <span className={`block font-extrabold leading-tight tracking-tight ${dark ? "text-zinc-900" : "text-white"}`}>Open IELTS</span>
        <span className={`text-xs ${dark ? "text-zinc-500" : "text-emerald-200/80"}`}>Free · Unlimited · Open</span>
      </span>
    </Link>
  );
}

export function Shell({ children }: { children: React.ReactNode }) {
  const path = usePathname();
  const active = (href: string) => path === href || path.startsWith(href + "/");
  return (
    <div className="mx-auto flex min-h-screen max-w-[1440px]">
      <aside className="sticky top-0 hidden h-screen w-68 shrink-0 flex-col overflow-y-auto bg-gradient-to-b from-pine-950 via-pine-900 to-pine-800 p-5 text-white lg:flex">
        <Logo />
        <p className="mb-2 mt-8 px-3 text-[11px] font-bold uppercase tracking-[.14em] text-emerald-200/60">Learn</p>
        <nav className="space-y-1 text-sm" aria-label="Primary">
          {nav.map(({ name, href, icon: Icon }) => (
            <Link key={href} href={href} aria-current={active(href) ? "page" : undefined}
              className={`relative flex items-center gap-3 rounded-2xl px-3 py-2.5 font-medium transition ${active(href) ? "bg-white text-pine-900 shadow-lg" : "text-emerald-50/85 hover:bg-white/10 hover:text-white"}`}>
              <Icon size={18} className={active(href) ? "text-emerald-700" : "text-emerald-300/80"} />
              {name}
              {active(href) && <span className="ml-auto h-2 w-2 rounded-full bg-amber-400" />}
            </Link>
          ))}
        </nav>
        <div className="mt-auto space-y-3 pt-6">
          <div className="rounded-3xl bg-white/10 p-4 ring-1 ring-white/10">
            <div className="flex items-center justify-between">
              <p className="text-xs font-bold uppercase tracking-wide text-emerald-200">Daily goal</p>
              <span className="chip bg-amber-400/20 text-amber-200"><Flame size={12} /> 6 days</span>
            </div>
            <p className="mt-1.5 text-lg font-extrabold">18 <span className="text-sm font-medium text-emerald-100/70">/ 30 min</span></p>
            <div className="mt-2 h-2 overflow-hidden rounded-full bg-white/15">
              <div className="h-full w-3/5 rounded-full bg-gradient-to-r from-amber-300 to-amber-500" />
            </div>
            <p className="mt-2.5 flex items-center gap-1.5 text-xs text-emerald-100/80"><Zap size={13} className="text-amber-300" /> 1,240 XP · Level 5</p>
          </div>
          <p className="px-1 text-center text-[11px] text-emerald-100/50">Demo progress until account data syncs</p>
        </div>
      </aside>

      <div className="min-w-0 flex-1">
        <header className="sticky top-0 z-20 border-b border-zinc-200/60 bg-[#f4f6f2]/85 backdrop-blur-xl">
          <div className="flex items-center gap-2.5 px-4 py-3 sm:px-8">
            <span className="lg:hidden"><Logo dark /></span>
            <label className="relative ml-1 hidden max-w-sm flex-1 md:block">
              <Search size={16} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-400" />
              <input type="search" placeholder="Search tests, drills, words…" aria-label="Search (coming soon)"
                className="w-full rounded-full border border-zinc-200 bg-white/90 py-2.5 pl-10 pr-4 text-sm placeholder:text-zinc-400 focus:border-emerald-600 focus:outline-none focus:ring-4 focus:ring-emerald-600/10" />
            </label>
            <span className="chip hidden bg-emerald-600 text-white xl:inline-flex">FREE FOREVER</span>
            <span className="chip hidden bg-amber-100 text-amber-800 sm:inline-flex"><Target size={13} /> Target 7.5</span>
            <span className="chip hidden bg-orange-100 text-orange-800 md:inline-flex"><Flame size={13} /> 6</span>
            <span className="chip hidden bg-violet-100 text-violet-800 md:inline-flex"><Zap size={13} /> 1,240 XP</span>
            <div className="ml-auto flex items-center gap-2">
              <Link href="/mock" className="btn hidden bg-pine-900 text-white sm:inline-flex"><Play size={15} /> Start mock</Link>
              <AuthButton />
            </div>
          </div>
        </header>

        <main className="px-4 pb-28 pt-6 sm:px-8 sm:pt-8 lg:pb-10">{children}</main>
        <footer className="hidden px-8 pb-8 text-xs leading-5 text-zinc-500 lg:block">
          Not affiliated with IELTS, British Council, IDP or Cambridge. IELTS is a trademark of its owners.
          Original content CC BY · Code MIT · Built in the open.
        </footer>
      </div>

      <nav aria-label="Mobile" className="fixed inset-x-3 bottom-3 z-20 grid grid-cols-5 rounded-3xl bg-pine-950/95 p-1.5 shadow-2xl shadow-pine-950/30 backdrop-blur lg:hidden">
        {mobileNav.map(({ name, href, icon: Icon }) => (
          <Link key={href} href={href} aria-current={active(href) ? "page" : undefined}
            className={`flex flex-col items-center gap-0.5 rounded-2xl py-2 text-[10px] font-semibold transition ${active(href) ? "bg-amber-400 text-pine-950" : "text-emerald-50/80"}`}>
            <Icon size={19} />{name.replace("Full ", "")}
          </Link>
        ))}
      </nav>
    </div>
  );
}
