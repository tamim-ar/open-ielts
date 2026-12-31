import { GitPullRequest, HeartHandshake, PenLine, ShieldCheck, Users } from "lucide-react";
import { PageHead } from "@/components/ui";

const steps = [
  { icon: PenLine, title: "Write something original", desc: "A test, passage, cue card, essay prompt or word list. Never copy Cambridge, books or other sites." },
  { icon: GitPullRequest, title: "Add it as JSON + open a PR", desc: "Content lives in /data in the GitHub repo. One file per test, with answers and Bangla explanations." },
  { icon: ShieldCheck, title: "Review, then publish", desc: "A reviewer checks answers and explanations. Once merged, it is free for every learner, forever." },
];
const roles = [
  ["Guest", "Practice without an account"],
  ["Student", "Everything unlimited, progress saved"],
  ["Contributor", "Submit content for review"],
  ["Reviewer / Teacher", "Approve content, fix answer keys"],
  ["Admin", "Full control of users and content"],
];

export default function Contribute() {
  return (
    <div className="space-y-8">
      <PageHead title="Contribute content"
        sub="Open IELTS grows because learners and teachers add original material. Your test could help thousands of students — free." />
      <section className="grid gap-4 md:grid-cols-3">
        {steps.map(({ icon: Icon, title, desc }, i) => (
          <article key={title} className="card card-hover fade-up p-6" style={{ animationDelay: `${i * 70}ms` }}>
            <span className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-pine-900 to-emerald-700 text-amber-300 shadow-lg"><Icon size={22} /></span>
            <p className="mt-4 text-xs font-bold uppercase tracking-wide text-zinc-400">Step {i + 1}</p>
            <h2 className="mt-1 font-extrabold">{title}</h2>
            <p className="mt-1.5 text-sm leading-6 text-zinc-600">{desc}</p>
          </article>
        ))}
      </section>
      <section className="grid gap-4 lg:grid-cols-5">
        <div className="card p-6 lg:col-span-3">
          <h2 className="flex items-center gap-2 font-extrabold"><Users size={19} className="text-emerald-700" /> Roles — no paid tier</h2>
          <ul className="mt-4 divide-y divide-zinc-100">
            {roles.map(([role, desc]) => (
              <li key={role} className="flex flex-wrap items-center gap-2 py-3">
                <span className="chip bg-emerald-100 text-emerald-800">{role}</span>
                <span className="text-sm text-zinc-600">{desc}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-pine-950 to-emerald-800 p-6 text-white lg:col-span-2">
          <HeartHandshake className="absolute -right-3 -top-3 opacity-15" size={120} aria-hidden />
          <h2 className="relative text-xl font-black">Licence, in plain words</h2>
          <ul className="relative mt-3 list-disc space-y-2 pl-5 text-sm leading-6 text-emerald-100/90">
            <li>Code is MIT — use it, fork it, self-host it.</li>
            <li>Original content is CC BY — share with credit.</li>
            <li>Share-alike word lists stay in /data with attribution.</li>
          </ul>
        </div>
      </section>
    </div>
  );
}
