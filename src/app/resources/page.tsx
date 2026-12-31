import { ExternalLink, LibraryBig, ShieldCheck } from "lucide-react";
import { officialLinks } from "@/lib/content";
import { PageHead } from "@/components/ui";

export default function Resources() {
  return (
    <div className="space-y-6">
      <PageHead title="Official free resources"
        sub="Linked, not copied — official material stays with its owners. Use these alongside Open IELTS practice." />
      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {officialLinks.map((l, i) => (
          <a key={l.url} href={l.url} target="_blank" rel="noreferrer"
            className="card card-hover fade-up group p-6" style={{ animationDelay: `${i * 60}ms` }}>
            <div className="flex items-start justify-between">
              <span className="grid h-11 w-11 place-items-center rounded-2xl bg-pine-900 text-amber-300"><LibraryBig size={20} /></span>
              <ExternalLink size={17} className="text-zinc-400 transition group-hover:text-emerald-700" />
            </div>
            <h2 className="mt-4 font-extrabold leading-snug">{l.name}</h2>
            <p className="mt-1.5 text-sm leading-6 text-zinc-600">{l.note}</p>
            <span className="chip mt-4 bg-emerald-100 text-emerald-800">Free · official site</span>
          </a>
        ))}
        <div className="rounded-3xl bg-pine-950 p-6 text-white">
          <ShieldCheck size={26} className="text-amber-300" />
          <h2 className="mt-3 font-extrabold">Why we link instead of copy</h2>
          <p className="mt-1.5 text-sm leading-6 text-emerald-100/85">
            Official tests are copyrighted. Open IELTS writes its own original tests (CC BY) and links you to
            official samples, so the project stays open and safe for everyone.
          </p>
        </div>
      </section>
    </div>
  );
}
