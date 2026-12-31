"use client";
import { useState } from "react";
export default function Writing() {
  const [text, setText] = useState("");
  const words = text.trim() ? text.trim().split(/\s+/).length : 0;
  return (<div><h1 className="text-2xl font-bold">Writing Task 2</h1>
    <p className="mt-2 text-zinc-600">Some people think university education should be free for all students. To what extent do you agree or disagree? (Original prompt, CC BY)</p>
    <textarea value={text} onChange={e => setText(e.target.value)} rows={14} className="mt-4 w-full rounded-xl border p-4" placeholder="Write at least 250 words..." />
    <p className="mt-2 text-sm">{words} words {words >= 250 ? "✓" : `(need ${250-words} more)`} · 40:00 timer in exam mode</p>
    <button className="mt-3 rounded bg-zinc-900 px-4 py-2 text-white" onClick={() => alert("AI scoring: add free Gemini/Groq key or your own key in settings (scaffold).")}>Get AI feedback</button>
  </div>);
}
