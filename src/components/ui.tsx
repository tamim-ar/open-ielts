import Link from "next/link";
import { Check, Sparkles } from "lucide-react";
import { tasks, week } from "@/lib/content";

export function DemoBadge({ label = "Demo data" }: { label?: string }) {
  return <span className="chip bg-violet-100 text-violet-800 ring-1 ring-violet-200"><Sparkles size={12} />{label}</span>;
}

export function PageHead({ title, sub, action }: { title: string; sub: string; action?: React.ReactNode }) {
  return (
    <div className="fade-up flex flex-wrap items-end justify-between gap-3">
      <div>
        <h1 className="text-3xl font-black tracking-tight sm:text-4xl">{title}</h1>
        <p className="mt-1.5 max-w-2xl text-zinc-600">{sub}</p>
      </div>
      {action}
    </div>
  );
}

export function Progress({ value, bar = "bg-emerald-500", h = "h-2.5" }: { value: number; bar?: string; h?: string }) {
  return (
    <div className={`${h} overflow-hidden rounded-full bg-zinc-100`} role="progressbar" aria-valuenow={value} aria-valuemin={0} aria-valuemax={100}>
      <div className={`${h} rounded-full ${bar} transition-all duration-700`} style={{ width: `${Math.min(100, value)}%` }} />
    </div>
  );
}

export function TaskList({ compact = false }: { compact?: boolean }) {
  return (
    <ul className="space-y-2.5">
      {tasks.map((t) => (
        <li key={t.t} className="flex items-center gap-3 rounded-2xl bg-zinc-50 p-3 ring-1 ring-zinc-100 transition hover:bg-emerald-50/60">
          <span className={`grid h-7 w-7 shrink-0 place-items-center rounded-full ${t.done ? "bg-emerald-500 text-white" : "bg-white text-transparent ring-1 ring-zinc-300"}`}>
            <Check size={15} strokeWidth={3} />
          </span>
          <span className="min-w-0">
            <span className={`block truncate text-sm font-medium ${t.done ? "text-zinc-400 line-through" : ""}`}>{t.t}</span>
            {!compact && <span className="text-xs text-zinc-500">{t.meta}</span>}
          </span>
          <span className="chip ml-auto shrink-0 bg-amber-100 text-amber-800">+{t.xp} XP</span>
        </li>
      ))}
    </ul>
  );
}

export function WeekChart({ dark = false }: { dark?: boolean }) {
  const max = Math.max(...week.map((w) => w.m));
  return (
    <div>
      <div className="flex h-36 items-end gap-2">
        {week.map((w, i) => (
          <div key={w.d} className="group flex flex-1 flex-col items-center gap-2">
            <span className="text-[11px] font-semibold text-zinc-500 opacity-0 transition group-hover:opacity-100">{w.m}m</span>
            <div
              className={`w-full rounded-t-xl transition-all duration-500 group-hover:opacity-80 ${i === week.length - 1 ? "bg-amber-400" : dark ? "bg-pine-900" : "bg-emerald-500/85"}`}
              style={{ height: `${Math.max(10, (w.m / max) * 104)}px` }}
              title={`${w.d}: ${w.m} minutes`}
            />
            <span className="text-[11px] font-medium text-zinc-500">{w.d}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function BandGauge({ band = 6.5, target = 7.5 }: { band?: number; target?: number }) {
  const r = 80, c = Math.PI * r;
  const frac = band / 9, tFrac = target / 9;
  const angle = Math.PI * (1 - tFrac);
  const tx = 100 + r * Math.cos(angle), ty = 100 - r * Math.sin(angle);
  return (
    <div className="relative mx-auto w-52">
      <svg viewBox="0 0 200 112" className="w-full">
        <path d="M20 100 A80 80 0 0 1 180 100" fill="none" stroke="#e7eae4" strokeWidth="16" strokeLinecap="round" />
        <path d="M20 100 A80 80 0 0 1 180 100" fill="none" stroke="url(#gauge)" strokeWidth="16" strokeLinecap="round"
          strokeDasharray={`${frac * c} ${c}`} />
        <circle cx={tx} cy={ty} r="6" fill="#f59e0b" stroke="#fff" strokeWidth="2.5" />
        <defs>
          <linearGradient id="gauge" x1="0" x2="1">
            <stop offset="0%" stopColor="#0c2b26" /><stop offset="60%" stopColor="#059669" /><stop offset="100%" stopColor="#f59e0b" />
          </linearGradient>
        </defs>
      </svg>
      <div className="absolute inset-x-0 bottom-0 text-center">
        <p className="text-4xl font-black leading-none">{band.toFixed(1)}</p>
        <p className="mt-1 text-xs font-medium text-zinc-500">estimated · target {target.toFixed(1)} ●</p>
      </div>
    </div>
  );
}

export function SectionTitle({ children, href, linkLabel }: { children: React.ReactNode; href?: string; linkLabel?: string }) {
  return (
    <div className="flex items-center justify-between gap-3">
      <h2 className="text-lg font-extrabold tracking-tight">{children}</h2>
      {href && <Link href={href} className="text-sm font-semibold text-emerald-700 hover:underline">{linkLabel ?? "View all"} →</Link>}
    </div>
  );
}
