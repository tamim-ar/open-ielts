import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { suggestedTasks } from "@/lib/content";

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
      <div className={`${h} rounded-full ${bar} transition-[width] duration-500`} style={{ width: `${Math.min(100, Math.max(0, value))}%` }} />
    </div>
  );
}

export function EmptyState({ title, sub, href, cta }: { title: string; sub: string; href?: string; cta?: string }) {
  return (
    <div className="rounded-3xl bg-zinc-50 p-6 text-center ring-1 ring-zinc-100">
      <p className="font-extrabold">{title}</p>
      <p className="mx-auto mt-1 max-w-md text-sm leading-6 text-zinc-600">{sub}</p>
      {href && cta && <Link href={href} className="btn mt-4 bg-pine-900 text-white">{cta}</Link>}
    </div>
  );
}

/** Suggested next tasks — recommendations only, nothing marked done. */
export function TaskList({ compact = false }: { compact?: boolean }) {
  return (
    <ul className="space-y-2.5">
      {suggestedTasks.map((t) => (
        <li key={t.t}>
          <Link href={t.href} className="flex items-center gap-3 rounded-2xl bg-zinc-50 p-3 ring-1 ring-zinc-100 transition hover:bg-emerald-50/60">
            <span className="min-w-0">
              <span className="block truncate text-sm font-medium">{t.t}</span>
              {!compact && <span className="text-xs text-zinc-500">{t.meta}</span>}
            </span>
            <ArrowRight size={15} className="ml-auto shrink-0 text-emerald-700" />
          </Link>
        </li>
      ))}
    </ul>
  );
}

/** Attempts per day; all zeros until attempts are saved. */
export function WeekChart({ data, dark = false }: { data?: { d: string; m: number }[]; dark?: boolean }) {
  const week = data ?? ["Sat", "Sun", "Mon", "Tue", "Wed", "Thu", "Fri"].map((d) => ({ d, m: 0 }));
  const max = Math.max(1, ...week.map((w) => w.m));
  return (
    <div>
      <div className="flex h-36 items-end gap-2">
        {week.map((w, i) => (
          <div key={i} className="group flex flex-1 flex-col items-center gap-2">
            <span className="text-[11px] font-semibold text-zinc-500 opacity-0 transition group-hover:opacity-100">{w.m}</span>
            <div
              className={`w-full rounded-t-xl transition-opacity duration-200 group-hover:opacity-80 ${w.m === 0 ? "bg-zinc-200" : i === week.length - 1 ? "bg-amber-400" : dark ? "bg-pine-900" : "bg-emerald-500/85"}`}
              style={{ height: `${w.m === 0 ? 6 : Math.max(10, (w.m / max) * 104)}px` }}
              title={`${w.d}: ${w.m} attempts`}
            />
            <span className="text-[11px] font-medium text-zinc-500">{w.d}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/** band/target null = no data yet (shows —, never an invented number). */
export function BandGauge({ band = null, target = null }: { band?: number | null; target?: number | null }) {
  const r = 80, c = Math.PI * r;
  const frac = band != null ? band / 9 : 0;
  const tFrac = target != null ? target / 9 : null;
  const angle = tFrac != null ? Math.PI * (1 - tFrac) : null;
  const tx = angle != null ? 100 + r * Math.cos(angle) : null;
  const ty = angle != null ? 100 - r * Math.sin(angle) : null;
  return (
    <div className="relative mx-auto w-52">
      <svg viewBox="0 0 200 112" className="w-full">
        <path d="M20 100 A80 80 0 0 1 180 100" fill="none" stroke="#e7eae4" strokeWidth="16" strokeLinecap="round" />
        {band != null && (
          <path d="M20 100 A80 80 0 0 1 180 100" fill="none" stroke="url(#gauge)" strokeWidth="16" strokeLinecap="round"
            strokeDasharray={`${frac * c} ${c}`} />
        )}
        {tx != null && ty != null && <circle cx={tx} cy={ty} r="6" fill="#f59e0b" stroke="#fff" strokeWidth="2.5" />}
        <defs>
          <linearGradient id="gauge" x1="0" x2="1">
            <stop offset="0%" stopColor="#0c2b26" /><stop offset="60%" stopColor="#059669" /><stop offset="100%" stopColor="#f59e0b" />
          </linearGradient>
        </defs>
      </svg>
      <div className="absolute inset-x-0 bottom-0 text-center">
        <p className="text-4xl font-black leading-none">{band != null ? band.toFixed(1) : "—"}</p>
        <p className="mt-1 text-xs font-medium text-zinc-500">
          {band != null ? "average attempt band" : "no attempts yet"}{target != null ? ` · target ${target.toFixed(1)} ●` : ""}
        </p>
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
