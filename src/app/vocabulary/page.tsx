const topics = [["Education","12 topics"],["Environment","10 topics"],["Technology","10 topics"],["Health","8 topics"],["Work & Business","10 topics"],["Travel","8 topics"]];
export default function Vocabulary() {
  return (<div><h1 className="text-2xl font-bold">Vocabulary</h1>
    <p className="mt-2 text-zinc-600">Topic word lists with Bangla meanings + spaced repetition. Seed data from open lists (NGSL/NAWL, CC BY-SA).</p>
    <div className="mt-6 grid gap-4 sm:grid-cols-3">{topics.map(([t,c]) => <div key={t} className="rounded-xl border p-5"><h2 className="font-semibold">{t}</h2><p className="text-sm text-zinc-600">{c}</p></div>)}</div></div>);
}
