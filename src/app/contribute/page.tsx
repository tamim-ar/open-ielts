import { CircleDot, GitFork, GitPullRequest, HeartHandshake, PenLine, ShieldCheck, Star, Users } from "lucide-react";
import { PageHead } from "@/components/ui";
import { GITHUB_FORK, GITHUB_ISSUES, GITHUB_PULLS, GITHUB_REPO, GithubIcon } from "@/components/github";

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
      <section className="rounded-3xl bg-zinc-950 p-6 text-white sm:p-8">
        <p className="flex items-center gap-2 text-sm font-semibold text-zinc-300"><GithubIcon size={20} /> github.com/tamim-ar/open-ielts</p>
        <h2 className="mt-2 text-2xl font-black tracking-tight">Star it, fork it, improve it</h2>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-zinc-300">
          The whole site is open source. A star helps other learners find it; an issue or pull request makes it better.
        </p>
        <div className="mt-5 flex flex-wrap gap-2.5">
          <a href={GITHUB_REPO} target="_blank" rel="noopener noreferrer" className="btn bg-amber-400 px-5 py-2.5 text-zinc-950"><Star size={16} aria-hidden /> Star on GitHub</a>
          <a href={GITHUB_FORK} target="_blank" rel="noopener noreferrer" className="btn bg-white/10 px-5 py-2.5 text-white ring-1 ring-white/25"><GitFork size={16} aria-hidden /> Fork</a>
          <a href={GITHUB_ISSUES} target="_blank" rel="noopener noreferrer" className="btn bg-white/10 px-5 py-2.5 text-white ring-1 ring-white/25"><CircleDot size={16} aria-hidden /> Issues</a>
          <a href={GITHUB_PULLS} target="_blank" rel="noopener noreferrer" className="btn bg-white/10 px-5 py-2.5 text-white ring-1 ring-white/25"><GitPullRequest size={16} aria-hidden /> Pull requests</a>
        </div>
        <ol className="mt-6 grid gap-3 text-sm leading-6 text-zinc-300 sm:grid-cols-3">
          <li><strong className="text-white">1. Fork</strong> the repo and clone your fork.</li>
          <li><strong className="text-white">2. Add</strong> original content in <code className="rounded bg-white/10 px-1.5 py-0.5">/data</code> or fix code, then commit.</li>
          <li><strong className="text-white">3. Open a PR</strong> — a reviewer checks it before merge.</li>
        </ol>
      </section>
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
