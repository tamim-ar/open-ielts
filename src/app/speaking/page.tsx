"use client";
import { useRef, useState } from "react";
import { Bot, Mic, Square, Timer } from "lucide-react";
import { PageHead } from "@/components/ui";

const criteria = ["Fluency & Coherence", "Lexical Resource", "Grammar Range & Accuracy", "Pronunciation"];
const bullets = ["where it is", "what you do there", "who you go with", "why you enjoy it"];

export default function Speaking() {
  const [url, setUrl] = useState("");
  const [recording, setRecording] = useState(false);
  const [error, setError] = useState("");
  const rec = useRef<MediaRecorder | null>(null);
  const chunks = useRef<Blob[]>([]);

  async function toggle() {
    if (recording) { rec.current?.stop(); setRecording(false); return; }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      chunks.current = [];
      const r = new MediaRecorder(stream);
      r.ondataavailable = (e) => chunks.current.push(e.data);
      r.onstop = () => {
        setUrl(URL.createObjectURL(new Blob(chunks.current, { type: "audio/webm" })));
        stream.getTracks().forEach((t) => t.stop());
      };
      rec.current = r; r.start(); setRecording(true); setError("");
    } catch {
      setError("Microphone access was blocked. Allow microphone permission in your browser, then try again.");
    }
  }

  return (
    <div className="space-y-6">
      <PageHead title="Speaking Part 2"
        sub="1 minute to prepare, then speak for 1–2 minutes. Record, listen back, improve."
        action={<span className="chip bg-white px-3.5 py-2 ring-1 ring-zinc-200"><Timer size={14} className="text-rose-500" /> Prep 1:00 · Speak 2:00</span>} />
      <section className="grid gap-4 lg:grid-cols-5">
        <div className="space-y-4 lg:col-span-3">
          <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-rose-600 to-pink-500 p-6 text-white shadow-lg shadow-rose-500/25 sm:p-8">
            <Mic className="absolute -right-4 -top-4 opacity-15" size={150} aria-hidden />
            <p className="chip relative bg-white/20 text-white ring-1 ring-white/30">CUE CARD · ORIGINAL, CC BY</p>
            <p className="relative mt-3 text-xl font-bold leading-8">Describe a place in your city that you enjoy visiting.</p>
            <p className="relative mt-3 text-rose-50/90">You should say:</p>
            <ul className="relative mt-1.5 list-disc space-y-1 pl-5 text-rose-50/95">
              {bullets.map((b) => <li key={b}>{b}</li>)}
            </ul>
          </div>
          <div className="card p-6 text-center">
            <button onClick={toggle} aria-pressed={recording}
              className={`mx-auto grid h-24 w-24 place-items-center rounded-full text-white shadow-xl transition active:scale-95 ${recording ? "animate-pulse-ring bg-rose-600" : "bg-pine-900 hover:bg-pine-800"}`}>
              {recording ? <Square size={30} /> : <Mic size={34} />}
            </button>
            <p className="mt-4 font-bold">{recording ? "Recording… tap to stop" : url ? "Record again" : "Tap to start recording"}</p>
            <p className="mt-1 text-sm text-zinc-500">Your audio stays in this browser tab.</p>
            {error && <p className="mx-auto mt-3 max-w-md rounded-2xl bg-rose-50 p-3 text-sm text-rose-700">{error}</p>}
            {url && <audio controls src={url} className="mx-auto mt-4 w-full max-w-md" />}
          </div>
        </div>
        <aside className="space-y-4 lg:col-span-2">
          <div className="card p-6">
            <h2 className="flex items-center gap-2 font-extrabold"><Bot size={18} className="text-emerald-700" /> AI feedback criteria</h2>
            <ul className="mt-4 space-y-2.5">
              {criteria.map((c) => (
                <li key={c} className="rounded-2xl bg-zinc-50 px-3.5 py-3 text-sm font-semibold ring-1 ring-zinc-100">{c}</li>
              ))}
            </ul>
            <p className="mt-4 text-sm leading-6 text-zinc-600">
              Next: in-browser Whisper transcript + AI band feedback per criterion, with Bangla tips.
              Transcription runs on your device, so it stays free and unlimited.
            </p>
          </div>
          <div className="card p-6">
            <h2 className="font-extrabold">Band 7+ habits</h2>
            <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm leading-6 text-zinc-600">
              <li>Use the full 2 minutes — add a small story.</li>
              <li>Link ideas: <i>actually, in fact, on top of that</i>.</li>
              <li>Paraphrase the cue card, don&apos;t repeat it.</li>
            </ul>
          </div>
        </aside>
      </section>
    </div>
  );
}
