import Link from "next/link";
import { BookA, Flame, Layers, RotateCcw } from "lucide-react";
import { vocabCategories } from "@/lib/content";
import { PageHead } from "@/components/ui";
import { getCurrentProfile } from "@/lib/profile";
import { getUserStats } from "@/lib/stats";
export const dynamic = "force-dynamic";

export default async function Vocabulary() {
  const profile = await getCurrentProfile();
  const stats = await getUserStats(profile?.id);
  return (
    <div className="space-y-6">
      <PageHead title="Vocabulary"
        sub="Topic word lists with Bangla meanings and spaced repetition. Seed data from open lists (NGSL/NAWL, CC BY-SA)." />
      <section className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-violet-900 to-indigo-700 p-6 text-white sm:p-8">
        <BookA className="absolute -right-4 -top-4 opacity-15" size={150} aria-hidden />
        <div className="relative flex flex-wrap items-center gap-6">
          <div>
            <p className="chip bg-white/15 text-white ring-1 ring-white/25"><RotateCcw size={13} /> DUE TODAY</p>
            <p className="mt-3 text-3xl font-black">{stats.vocabDue} words to review</p>
            <p className="mt-1 text-violet-100/90">{profile ? "From your saved vocabulary progress" : "Sign in to track your reviews"}</p>
            {!profile && <Link href="/auth/sign-up" className="btn mt-4 bg-amber-400 text-pine-950">Create free account</Link>}
          </div>
          <div className="ml-auto flex gap-6 text-center">
            <div><p className="text-2xl font-black">{stats.vocabTotal.toLocaleString()}</p><p className="text-xs text-violet-100/80">words in progress</p></div>
            <div><p className="flex items-center gap-1 text-2xl font-black"><Flame size={20} className="text-orange-300" />{profile?.streakDays ?? 0}</p><p className="text-xs text-violet-100/80">day streak</p></div>
          </div>
        </div>
      </section>
      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {vocabCategories.map((t, i) => (
          <article key={t.name} className="card card-hover fade-up p-5" style={{ animationDelay: `${i * 50}ms` }}>
            <span className={`chip ${t.color}`}><Layers size={13} /> Category</span>
            <h2 className="mt-3 text-lg font-extrabold">{t.name}</h2>
            <p className="mt-0.5 text-sm text-zinc-500">Bangla meanings · examples · spaced repetition</p>
            <p className="mt-3 text-xs text-zinc-500">No words learned yet — lists are being added by contributors.</p>
          </article>
        ))}
      </section>
    </div>
  );
}
