import { leaders } from "@/lib/content";
export default function Leaderboard(){return(<div className="space-y-6">
  <div><h1 className="text-3xl font-black">Leaderboard</h1><p className="mt-1 text-zinc-600">Bronze league · resets weekly · XP from practice, not payment.</p></div>
  <section className="card overflow-hidden">{leaders.map(([n,b,x],i)=>(
    <div key={n as string} className={`flex items-center gap-4 border-b border-zinc-100 p-5 last:border-0 ${n==="You"?"bg-emerald-50":""}`}>
      <span className="grid h-10 w-10 place-items-center rounded-full bg-amber-100 font-black">{i+1}</span>
      <span className="font-semibold">{n}</span><span className="chip bg-zinc-100">Band {b}</span>
      <span className="ml-auto font-bold">{x} XP</span></div>))}</section>
</div>);}
