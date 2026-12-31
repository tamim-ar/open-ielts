import { Crown, Medal, Trophy, Zap } from "lucide-react";
import { EmptyState, PageHead } from "@/components/ui";
import { getCurrentProfile } from "@/lib/profile";
import { getLeaderboard } from "@/lib/stats";
export const dynamic = "force-dynamic";

const podiumStyle = [
  "bg-gradient-to-b from-zinc-100 to-white ring-zinc-200 sm:mt-8",
  "bg-gradient-to-b from-amber-100 to-white ring-amber-300",
  "bg-gradient-to-b from-orange-100 to-white ring-orange-200 sm:mt-12",
];

export default async function Leaderboard() {
  const [profile, leaders] = await Promise.all([getCurrentProfile(), getLeaderboard(50)]);
  const top3 = leaders.slice(0, 3);
  const podiumOrder = top3.length === 3 ? [1, 0, 2] : top3.map((_, i) => i);
  return (
    <div className="space-y-6">
      <PageHead title="Leaderboard"
        sub="Real XP from real learners — XP comes from practice, never from payment." />

      {leaders.length === 0 ? (
        <EmptyState title="No learners yet" sub="The leaderboard is empty. Sign up, complete onboarding, and practice to earn the first XP."
          href="/auth/sign-up" cta="Create free account" />
      ) : (
        <>
          <section className="grid items-start gap-4 sm:grid-cols-3">
            {podiumOrder.map((idx, pos) => {
              const u = top3[idx];
              const name = u.name ?? u.email;
              return (
                <div key={u.id} className={`card fade-up p-6 text-center ring-1 ${podiumStyle[pos] ?? podiumStyle[1]}`} style={{ animationDelay: `${pos * 80}ms` }}>
                  <span className={`mx-auto grid h-16 w-16 place-items-center rounded-full text-xl font-black text-white shadow-lg ${idx === 0 ? "bg-gradient-to-br from-amber-400 to-amber-600" : idx === 1 ? "bg-gradient-to-br from-zinc-400 to-zinc-600" : "bg-gradient-to-br from-orange-400 to-orange-600"}`}>
                    {name[0]?.toUpperCase()}
                  </span>
                  {idx === 0 && <Crown className="mx-auto mt-2 text-amber-500" size={22} />}
                  <p className="mt-2 truncate text-lg font-extrabold">{name}</p>
                  <p className="text-sm text-zinc-500">#{idx + 1}{u.targetBand != null ? ` · Target ${u.targetBand.toFixed(1)}` : ""}</p>
                  <p className="mt-2 inline-flex items-center gap-1 font-black"><Zap size={16} className="text-violet-600" /> {u.xp.toLocaleString()} XP</p>
                </div>
              );
            })}
          </section>

          <section className="card overflow-hidden">
            <div className="flex items-center justify-between border-b border-zinc-100 p-5">
              <h2 className="flex items-center gap-2 font-extrabold"><Trophy size={18} className="text-amber-500" /> All learners</h2>
              <span className="text-sm text-zinc-500">{leaders.length} learner{leaders.length === 1 ? "" : "s"}</span>
            </div>
            <ol>
              {leaders.map((u, i) => {
                const name = u.name ?? u.email;
                const isMe = profile?.id === u.id;
                return (
                  <li key={u.id} className={`flex items-center gap-4 border-b border-zinc-100 p-4 last:border-0 sm:p-5 ${isMe ? "bg-emerald-50" : "hover:bg-zinc-50"}`}>
                    <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-full font-black ${i === 0 ? "bg-amber-400 text-pine-950" : i < 3 ? "bg-amber-100 text-amber-800" : "bg-zinc-100"}`}>{i + 1}</span>
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-pine-900 font-bold text-amber-300">{name[0]?.toUpperCase()}</span>
                    <span className="min-w-0">
                      <span className="block truncate font-semibold">{name}{isMe && <span className="chip ml-2 bg-emerald-600 text-white">YOU</span>}</span>
                      <span className="text-xs text-zinc-500">{u.streakDays}-day streak{u.targetBand != null ? ` · Target ${u.targetBand.toFixed(1)}` : ""}</span>
                    </span>
                    {i < 3 && <Medal size={18} className="ml-auto shrink-0 text-amber-500" />}
                    <span className={`${i < 3 ? "" : "ml-auto"} shrink-0 font-black`}>{u.xp.toLocaleString()} <span className="text-xs font-semibold text-zinc-500">XP</span></span>
                  </li>
                );
              })}
            </ol>
          </section>
        </>
      )}
    </div>
  );
}
