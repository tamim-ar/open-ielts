import { BookA, Flame, Layers, RotateCcw } from "lucide-react";
import { vocabTopics } from "@/lib/content";
import { DemoBadge, PageHead, Progress } from "@/components/ui";

export default function Vocabulary() {
  return (
    <div className="space-y-6">
      <PageHead title="Vocabulary"
        sub="Topic word lists with Bangla meanings and spaced repetition. Seed data from open lists (NGSL/NAWL, CC BY-SA)."
        action={<DemoBadge />} />
      <section className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-violet-900 to-indigo-700 p-6 text-white sm:p-8">
        <BookA className="absolute -right-4 -top-4 opacity-15" size={150} aria-hidden />
        <div className="relative flex flex-wrap items-center gap-6">
          <div>
            <p className="chip bg-white/15 text-white ring-1 ring-white/25"><RotateCcw size={13} /> DUE TODAY</p>
            <p className="mt-3 text-3xl font-black">38 words to review</p>
            <p className="mt-1 text-violet-100/90">About 8 minutes · keeps your streak alive</p>
          </div>
          <div className="ml-auto flex gap-6 text-center">
            <div><p className="text-2xl font-black">1,862</p><p className="text-xs text-violet-100/80">words known</p></div>
            <div><p className="flex items-center gap-1 text-2xl font-black"><Flame size={20} className="text-orange-300" />6</p><p className="text-xs text-violet-100/80">day streak</p></div>
            <div><p className="text-2xl font-black">92%</p><p className="text-xs text-violet-100/80">retention</p></div>
          </div>
        </div>
      </section>
      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {vocabTopics.map((t, i) => (
          <article key={t.name} className="card card-hover fade-up p-5" style={{ animationDelay: `${i * 50}ms` }}>
            <div className="flex items-start justify-between gap-2">
              <span className={`chip ${t.color}`}><Layers size={13} /> {t.topics} topics</span>
              <span className="text-sm font-bold">{t.done}%</span>
            </div>
            <h2 className="mt-3 text-lg font-extrabold">{t.name}</h2>
            <p className="mt-0.5 text-sm text-zinc-500">{t.words} words · Bangla meanings · examples</p>
            <div className="mt-4"><Progress value={t.done} bar="bg-violet-500" h="h-2" /></div>
            <p className="mt-2.5 text-xs text-zinc-500">{Math.round((t.words * t.done) / 100)} of {t.words} learned</p>
          </article>
        ))}
      </section>
      <p className="text-sm text-zinc-500">Progress above is demo data until vocabulary progress is saved to your account.</p>
    </div>
  );
}
