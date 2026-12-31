"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth/client";
export function AuthButton() {
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();
  if (isPending) return <span aria-hidden className="inline-block h-10 w-24 animate-pulse rounded-full bg-zinc-200/70" />;
  if (!session?.user) return <Link href="/auth/sign-in" className="btn bg-amber-400 text-[#0c2b26]">Sign in</Link>;
  return (<span className="flex items-center gap-2">
    <span className="hidden max-w-32 truncate text-sm font-medium sm:block">{session.user.name || session.user.email}</span>
    <button className="btn bg-white ring-1 ring-zinc-300" onClick={async () => { await authClient.signOut(); router.push("/"); router.refresh(); }}>Sign out</button>
  </span>);
}
