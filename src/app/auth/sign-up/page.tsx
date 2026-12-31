"use client";
import { useActionState } from "react";
import Link from "next/link";
import { authClient } from "@/lib/auth/client";
import { signUpWithEmail } from "./actions";
export default function Page() {
  const [state, formAction, pending] = useActionState(signUpWithEmail, null);
  return (<div className="mx-auto max-w-md">
    <div className="card p-8">
      <h1 className="text-2xl font-black">Create free account</h1>
      <p className="mt-1 text-sm text-zinc-600">Unlimited practice. No card, no premium, ever.</p>
      <button onClick={() => authClient.signIn.social({ provider: "google", callbackURL: "/dashboard" })}
        className="btn mt-6 w-full bg-white ring-1 ring-zinc-300">Continue with Google</button>
      <div className="my-5 flex items-center gap-3 text-xs text-zinc-400"><span className="h-px flex-1 bg-zinc-200"/>or email<span className="h-px flex-1 bg-zinc-200"/></div>
      <form action={formAction} className="space-y-4">
        <label className="block text-sm font-medium">Name
          <input name="name" type="text" required className="mt-1 w-full rounded-xl border border-zinc-300 px-3 py-2.5" placeholder="Your name" /></label>
        <label className="block text-sm font-medium">Email
          <input name="email" type="email" required className="mt-1 w-full rounded-xl border border-zinc-300 px-3 py-2.5" placeholder="you@example.com" /></label>
        <label className="block text-sm font-medium">Password
          <input name="password" type="password" required minLength={8} className="mt-1 w-full rounded-xl border border-zinc-300 px-3 py-2.5" placeholder="••••••••" /></label>
        {state?.error && <p className="rounded-xl bg-rose-50 p-3 text-sm text-rose-700">{state.error}</p>}
        <button disabled={pending} className="btn w-full bg-[#0c2b26] text-white disabled:opacity-60">{pending ? "Please wait…" : "Create account"}</button>
      </form>
      <p className="mt-5 text-center text-sm text-zinc-600">Already have an account? <Link href="/auth/sign-in" className="font-semibold text-emerald-700">Sign in</Link></p>
    </div></div>);
}
