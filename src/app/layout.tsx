import "./globals.css";
import Link from "next/link";
export const metadata = { title: "Open IELTS — free unlimited practice", description: "Open-source IELTS practice: mocks, drills, AI feedback, Bangla explanations. Free forever." };
const nav = [["Dashboard","/dashboard"],["Practice","/practice"],["Writing","/writing"],["Speaking","/speaking"],["Vocabulary","/vocabulary"],["Resources","/resources"],["Contribute","/contribute"]];
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (<html lang="en"><body>
    <header className="border-b"><div className="mx-auto flex max-w-6xl flex-wrap items-center gap-4 px-4 py-3">
      <Link href="/" className="text-lg font-bold">Open IELTS</Link>
      <span className="rounded bg-emerald-100 px-2 py-0.5 text-xs font-semibold text-emerald-800">FREE · OPEN SOURCE</span>
      <nav className="ml-auto flex flex-wrap gap-3 text-sm">{nav.map(([n,h]) => <Link key={h} href={h} className="hover:underline">{n}</Link>)}</nav>
    </div></header>
    <main className="mx-auto max-w-6xl px-4 py-8">{children}</main>
    <footer className="border-t py-6 text-center text-xs text-zinc-500">Not affiliated with IELTS, British Council, IDP or Cambridge. IELTS is a trademark of its owners. Original content CC BY.</footer>
  </body></html>);
}
