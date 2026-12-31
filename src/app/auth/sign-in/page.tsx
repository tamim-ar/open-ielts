"use client";
import { useActionState } from "react";
import Link from "next/link";
import { ArrowRight, Lock, Mail } from "lucide-react";
import { authClient } from "@/lib/auth/client";
import { signInWithEmail } from "./actions";
import { AuthShell, GoogleButton, OrDivider } from "@/components/auth-card";

export default function Page() {
  const [state, formAction, pending] = useActionState(signInWithEmail, null);
  return (
    <AuthShell title="Welcome back" sub="Sign in to continue your IELTS practice — your streak is waiting."
      footer={<>New here? <Link href="/auth/sign-up" className="font-bold text-emerald-700 hover:underline">Create free account</Link></>}>
      <GoogleButton onClick={() => authClient.signIn.social({ provider: "google", callbackURL: "/dashboard" })} />
      <OrDivider />
      <form action={formAction} className="space-y-4">
        <label className="block text-sm font-semibold">Email
          <span className="relative mt-1.5 block">
            <Mail size={16} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-400" />
            <input name="email" type="email" required autoComplete="email" className="input pl-10" placeholder="you@example.com" />
          </span>
        </label>
        <label className="block text-sm font-semibold">Password
          <span className="relative mt-1.5 block">
            <Lock size={16} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-400" />
            <input name="password" type="password" required minLength={8} autoComplete="current-password" className="input pl-10" placeholder="••••••••" />
          </span>
        </label>
        {state?.error && <p role="alert" className="rounded-2xl bg-rose-50 p-3.5 text-sm text-rose-700 ring-1 ring-rose-100">{state.error}</p>}
        <button disabled={pending} className="btn w-full bg-pine-900 py-3.5 text-white">
          {pending ? "Please wait…" : <>Sign in <ArrowRight size={16} /></>}
        </button>
      </form>
    </AuthShell>
  );
}
