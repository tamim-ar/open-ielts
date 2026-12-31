export default function Dashboard() {
  const cards = [["Target band","7.5"],["Exam countdown","Set your date"],["Streak","0 days"],["XP","0"],["Today's tasks","Reading drill · 20 vocab · Writing Task 2"],["Weak skill","Take a diagnostic"]];
  return (<div><h1 className="text-2xl font-bold">Dashboard</h1>
    <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{cards.map(([k,v]) => (
      <div key={k} className="rounded-xl border p-5"><p className="text-xs uppercase text-zinc-500">{k}</p><p className="mt-1 font-semibold">{v}</p></div>))}
    </div><p className="mt-4 text-sm text-zinc-500">Scaffold: wire to User + Attempt tables (Drizzle) after login.</p></div>);
}
