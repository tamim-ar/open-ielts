import { officialLinks } from "@/lib/content";
export default function Resources() {
  return (<div><h1 className="text-2xl font-bold">Official free resources</h1>
    <p className="mt-2 text-zinc-600">Linked, not copied — official material stays with its owners.</p>
    <ul className="mt-6 space-y-3">{officialLinks.map(l => <li key={l.url}><a className="underline" href={l.url} target="_blank" rel="noreferrer">{l.name}</a></li>)}</ul></div>);
}
