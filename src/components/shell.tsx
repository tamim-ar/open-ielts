"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import {
  LayoutDashboard, CalendarRange, MonitorPlay, Dumbbell, PenLine, Mic, BookA,
  Trophy, LibraryBig, HeartHandshake, UserRound, ShieldCheck, Search, Play,
} from "lucide-react";
import { AuthButton } from "@/components/auth-button";
import { GITHUB_REPO, GithubIcon, StarOnGithub } from "@/components/github";
import { Star } from "lucide-react";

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
];
const adminNavItem = { name: "Admin", href: "/admin", icon: ShieldCheck };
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
  const [isAdmin, setIsAdmin] = useState(false);
  useEffect(() => {
    let live = true;
    fetch("/api/me").then((r) => r.json()).then((d) => { if (live) setIsAdmin(d.role === "ADMIN"); }).catch(() => {});
    return () => { live = false; };
  }, []);
  const visibleNav = isAdmin ? [...nav, adminNavItem] : nav;
  const path = usePathname();
  const active = (href: string) => path === href || path.startsWith(href + "/");
  return (
    <div className="mx-auto flex min-h-screen max-w-[1440px]">
      <aside className="sticky top-0 hidden h-screen w-68 shrink-0 flex-col overflow-y-auto bg-gradient-to-b from-pine-950 via-pine-900 to-pine-800 p-5 text-white lg:flex">
        <Logo />
        <p className="mb-2 mt-8 px-3 text-[11px] font-bold uppercase tracking-[.14em] text-emerald-200/60">Learn</p>
        <nav className="space-y-1 text-sm" aria-label="Primary">
          {visibleNav.map(({ name, href, icon: Icon }) => (
            <Link key={href} href={href} aria-current={active(href) ? "page" : undefined}
              className={`relative flex items-center gap-3 rounded-2xl px-3 py-2.5 font-medium transition-colors duration-150 ${active(href) ? "bg-white text-pine-900 shadow-lg" : "text-emerald-50/85 hover:bg-white/10 hover:text-white"}`}>
              <Icon size={18} className={active(href) ? "text-emerald-700" : "text-emerald-300/80"} />
              {name}
              {active(href) && <span className="ml-auto h-2 w-2 rounded-full bg-amber-400" />}
            </Link>
          ))}
        </nav>
        <div className="mt-auto space-y-3 pt-6">
          <div className="rounded-3xl bg-white/10 p-4 ring-1 ring-white/10">
            <p className="text-xs font-bold uppercase tracking-wide text-emerald-200">Free forever</p>
            <p className="mt-1.5 text-sm leading-6 text-emerald-100/85">Unlimited practice. Your real progress appears after you sign in and complete onboarding.</p>
            <Link href="/onboarding" className="btn mt-3 w-full bg-amber-400 text-pine-950">Complete onboarding</Link>
          </div>
          <div className="flex gap-2 text-sm font-semibold">
            <StarOnGithub className="btn flex-1 bg-white text-pine-950" />
            <Link href="/contribute" className="btn flex-1 bg-white/10 text-white ring-1 ring-white/20">Contribute</Link>
          </div>
        </div>
      </aside>

      <div className="min-w-0 flex-1">
        <header className="sticky top-0 z-20 border-b border-zinc-200/60 bg-[#f4f6f2]">
          <div className="flex items-center gap-2.5 px-4 py-3 sm:px-8">
            <span className="lg:hidden"><Logo dark /></span>
            <label className="relative ml-1 hidden max-w-sm flex-1 md:block">
              <Search size={16} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-400" />
              <input type="search" placeholder="Search tests, drills, words…" aria-label="Search (coming soon)"
                className="w-full rounded-full border border-zinc-200 bg-white/90 py-2.5 pl-10 pr-4 text-sm placeholder:text-zinc-400 focus:border-emerald-600 focus:outline-none focus:ring-4 focus:ring-emerald-600/10" />
            </label>
            <span className="chip hidden bg-emerald-600 text-white xl:inline-flex">FREE FOREVER</span>
            <div className="ml-auto flex items-center gap-2">
              <a href={GITHUB_REPO} target="_blank" rel="noopener noreferrer"
                aria-label="Star Open IELTS on GitHub (opens in a new tab)"
                className="btn bg-white text-zinc-900 ring-1 ring-zinc-200">
                <GithubIcon size={16} /><Star size={14} className="text-amber-500" aria-hidden />
                <span className="hidden sm:inline">Star</span>
              </a>
              <Link href="/mock" className="btn hidden bg-pine-900 text-white sm:inline-flex"><Play size={15} /> Start mock</Link>
              <AuthButton />
            </div>
          </div>
        </header>

        <main className="px-4 pb-28 pt-6 sm:px-8 sm:pt-8 lg:pb-10">{children}</main>
        <footer className="hidden px-8 pb-8 text-xs leading-5 text-zinc-500 lg:block">
          Not affiliated with IELTS, British Council, IDP or Cambridge. IELTS is a trademark of its owners.
          Original content CC BY · Code MIT · Built in the open on{" "}
          <a href={GITHUB_REPO} target="_blank" rel="noopener noreferrer" className="font-semibold text-emerald-700 hover:underline">
            GitHub — tamim-ar/open-ielts
          </a>{" "}· <Link href="/contribute" className="font-semibold text-emerald-700 hover:underline">Contribute</Link>
        </footer>
      </div>

      <nav aria-label="Mobile" className="fixed inset-x-3 bottom-3 z-20 grid grid-cols-5 rounded-3xl bg-pine-950 p-1.5 shadow-xl shadow-pine-950/25 lg:hidden">
        {mobileNav.map(({ name, href, icon: Icon }) => (
          <Link key={href} href={href} aria-current={active(href) ? "page" : undefined}
            className={`flex flex-col items-center gap-0.5 rounded-2xl py-2 text-[10px] font-semibold transition-colors duration-150 ${active(href) ? "bg-amber-400 text-pine-950" : "text-emerald-50/80"}`}>
            <Icon size={19} />{name.replace("Full ", "")}
          </Link>
        ))}
      </nav>
    </div>
  );
}
