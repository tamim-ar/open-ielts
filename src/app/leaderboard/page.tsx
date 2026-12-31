import { Crown, Flame, Medal, Trophy, Zap } from "lucide-react";
import { leaders } from "@/lib/content";
import { DemoBadge, PageHead } from "@/components/ui";

const podiumOrder = [1, 0, 2];
const podiumStyle = [
  "bg-gradient-to-b from-zinc-100 to-white ring-zinc-200 sm:mt-8",
  "bg-gradient-to-b from-amber-100 to-white ring-amber-300",
  "bg-gradient-to-b from-orange-100 to-white ring-orange-200 sm:mt-12",
];
const leagues = ["Bronze", "Silver", "Gold", "Platinum", "Diamond"];

export default function Leaderboard() {
  const top3 = leaders.slice(0, 3);
  return (
    <div className="space-y-6">
      <PageHead title="Leaderboard"
        sub="Bronze league · resets weekly · XP comes from practice, never from payment."
        action={<DemoBadge />} />

      <section className="flex flex-wrap items-center gap-2" aria-label="Leagues">
        {leagues.map((l, i) => (
          <span key={l} className={`chip px-4 py-2 text-sm ${i === 0 ? "bg-amber-700 text-white" : "bg-white text-zinc-500 ring-1 ring-zinc-200"}`}>
            <Trophy size={14} /> {l}
          </span>
        ))}
        <span className="ml-auto text-sm text-zinc-500">Top 10 promote · bottom 5 demote</span>
      </section>

      <section className="grid items-start gap-4 sm:grid-cols-3">
        {podiumOrder.map((idx, pos) => {
          const [name, band, xp] = top3[idx];
          return (
            <div key={name} className={`card fade-up p-6 text-center ring-1 ${podiumStyle[pos]}`} style={{ animationDelay: `${pos * 80}ms` }}>
              <span className={`mx-auto grid h-16 w-16 place-items-center rounded-full text-xl font-black text-white shadow-lg ${idx === 0 ? "bg-gradient-to-br from-amber-400 to-amber-600" : idx === 1 ? "bg-gradient-to-br from-zinc-400 to-zinc-600" : "bg-gradient-to-br from-orange-400 to-orange-600"}`}>
                {name[0]}
              </span>
              {idx === 0 && <Crown className="mx-auto mt-2 text-amber-500" size={22} />}
              <p className="mt-2 text-lg font-extrabold">{name}</p>
              <p className="text-sm text-zinc-500">#{idx + 1} · Band {band.toFixed(1)}</p>
              <p className="mt-2 inline-flex items-center gap-1 font-black"><Zap size={16} className="text-violet-600" /> {xp.toLocaleString()} XP</p>
            </div>
          );
        })}
      </section>

      <section className="card overflow-hidden">
        <div className="flex items-center justify-between border-b border-zinc-100 p-5">
          <h2 className="font-extrabold">This week</h2>
          <span className="chip bg-orange-100 text-orange-800"><Flame size={13} /> Resets in 3 days</span>
        </div>
        <ol>
          {leaders.map(([name, band, xp], i) => (
            <li key={name} className={`flex items-center gap-4 border-b border-zinc-100 p-4 last:border-0 sm:p-5 ${name === "You" ? "bg-emerald-50" : "hover:bg-zinc-50"}`}>
              <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-full font-black ${i === 0 ? "bg-amber-400 text-pine-950" : i < 3 ? "bg-amber-100 text-amber-800" : "bg-zinc-100"}`}>{i + 1}</span>
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-pine-900 font-bold text-amber-300">{name[0]}</span>
              <span className="min-w-0">
                <span className="block truncate font-semibold">{name}{name === "You" && <span className="chip ml-2 bg-emerald-600 text-white">YOU</span>}</span>
                <span className="text-xs text-zinc-500">Band {band.toFixed(1)} · Bronze league</span>
              </span>
              {i < 3 && <Medal size={18} className="ml-auto shrink-0 text-amber-500" />}
              <span className={`${i < 3 ? "" : "ml-auto"} shrink-0 font-black`}>{xp.toLocaleString()} <span className="text-xs font-semibold text-zinc-500">XP</span></span>
            </li>
          ))}
        </ol>
      </section>
      <p className="text-sm text-zinc-500">Demo standings — real XP appears once attempts are saved to your account.</p>
    </div>
  );
}
