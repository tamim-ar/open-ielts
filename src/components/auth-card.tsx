import Link from "next/link";
import { Check, Flame, Target, Trophy } from "lucide-react";

export function AuthShell({ title, sub, children, footer }: {
  title: string; sub: string; children: React.ReactNode; footer: React.ReactNode;
}) {
  return (
    <div className="fade-up mx-auto grid max-w-4xl overflow-hidden rounded-[2.5rem] bg-white shadow-2xl shadow-pine-900/10 ring-1 ring-zinc-200/80 lg:grid-cols-2">
      <div className="relative hidden overflow-hidden bg-gradient-to-br from-pine-950 via-pine-900 to-emerald-800 p-9 text-white lg:block">
        <div className="hero-grid absolute inset-0" aria-hidden />
        <div className="relative">
          <span className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-amber-300 to-amber-500 text-lg font-black text-pine-900">O</span>
          <h2 className="mt-6 text-3xl font-black leading-tight">Your band 7.5<br />starts free.</h2>
          <ul className="mt-6 space-y-3.5 text-sm text-emerald-100/90">
            {["Unlimited mocks & drills — no coins", "AI Writing & Speaking feedback", "Bangla explanations for every answer", "Study plan built around your exam date"].map((t) => (
              <li key={t} className="flex gap-2.5"><Check size={17} className="shrink-0 text-amber-300" />{t}</li>
            ))}
          </ul>
          <div className="mt-8 grid grid-cols-3 gap-2.5 text-center">
            {[
              { icon: Target, v: "7.5", l: "target" },
              { icon: Flame, v: "6", l: "day streak" },
              { icon: Trophy, v: "#128", l: "league rank" },
            ].map(({ icon: Icon, v, l }) => (
              <div key={l} className="rounded-2xl bg-white/10 p-3 ring-1 ring-white/10">
                <Icon size={16} className="mx-auto text-amber-300" />
                <p className="mt-1 font-black">{v}</p><p className="text-[11px] text-emerald-100/75">{l}</p>
              </div>
            ))}
          </div>
          <p className="mt-3 text-[11px] text-emerald-100/55">Demo numbers — your real progress starts after sign-up.</p>
        </div>
      </div>
      <div className="p-7 sm:p-9">
        <h1 className="text-2xl font-black tracking-tight">{title}</h1>
        <p className="mt-1.5 text-sm leading-6 text-zinc-600">{sub}</p>
        {children}
        <p className="mt-6 text-center text-sm text-zinc-600">{footer}</p>
        <p className="mt-4 text-center text-xs text-zinc-400">
          Guest? <Link href="/practice" className="font-semibold text-emerald-700 hover:underline">Practice without an account</Link>
        </p>
      </div>
    </div>
  );
}

export function GoogleButton({ onClick }: { onClick: () => void }) {
  return (
    <button onClick={onClick} className="btn mt-6 w-full bg-white py-3 ring-1 ring-zinc-300 hover:ring-zinc-400">
      <svg width="18" height="18" viewBox="0 0 48 48" aria-hidden>
        <path fill="#FFC107" d="M43.6 20.1H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 8 3l5.7-5.7C34.3 6.1 29.3 4 24 4 13 4 4 13 4 24s9 20 20 20 20-9 20-20c0-1.3-.1-2.6-.4-3.9z" />
        <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 8 3l5.7-5.7C34.3 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
        <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z" />
        <path fill="#1976D2" d="M43.6 20.1H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C41 35.4 44 30.2 44 24c0-1.3-.1-2.6-.4-3.9z" />
      </svg>
      Continue with Google
    </button>
  );
}

export function OrDivider() {
  return (
    <div className="my-5 flex items-center gap-3 text-xs font-medium text-zinc-400">
      <span className="h-px flex-1 bg-zinc-200" />or with email<span className="h-px flex-1 bg-zinc-200" />
    </div>
  );
}
