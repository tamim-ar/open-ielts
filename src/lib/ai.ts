// AI provider interface: free-tier key on server, OR user's own free key (BYOK),
 // OR a local Ollama model for self-hosters. Software is unlimited; compute is the host's.
export type AiFeedback = { band: number; criteria: Record<string, number>; notes: string[] };
export async function scoreWriting(_text: string, _byokKey?: string): Promise<AiFeedback> {
  const key = _byokKey || process.env.GEMINI_API_KEY || process.env.GROQ_API_KEY;
  if (!key) throw new Error("No AI key configured. Add a free Gemini/Groq key or bring your own.");
  // TODO: call provider with IELTS rubric prompt, parse structured JSON.
  throw new Error("AI provider call not wired yet (scaffold).");
}
