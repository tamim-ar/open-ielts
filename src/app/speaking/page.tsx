"use client";
import { useRef, useState } from "react";
export default function Speaking() {
  const [url, setUrl] = useState<string>("");
  const [recording, setRecording] = useState(false);
  const rec = useRef<MediaRecorder | null>(null);
  const chunks = useRef<Blob[]>([]);
  async function toggle() {
    if (recording) { rec.current?.stop(); setRecording(false); return; }
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    chunks.current = [];
    const r = new MediaRecorder(stream);
    r.ondataavailable = e => chunks.current.push(e.data);
    r.onstop = () => { setUrl(URL.createObjectURL(new Blob(chunks.current, { type: "audio/webm" }))); stream.getTracks().forEach(t => t.stop()); };
    rec.current = r; r.start(); setRecording(true);
  }
  return (<div><h1 className="text-2xl font-bold">Speaking Part 2</h1>
    <p className="mt-2 text-zinc-600">Describe a place in your city that you enjoy visiting. You have 1 minute to prepare, then speak for 1–2 minutes. (Original cue card, CC BY)</p>
    <button onClick={toggle} className="mt-4 rounded bg-zinc-900 px-4 py-2 text-white">{recording ? "Stop recording" : "Start recording"}</button>
    {url && <audio controls src={url} className="mt-4 block" />}
    <p className="mt-3 text-sm text-zinc-500">Next: in-browser Whisper transcript + AI criterion feedback (fluency, vocabulary, grammar, pronunciation).</p></div>);
}
