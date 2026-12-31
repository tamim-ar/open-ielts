import Link from "next/link";
import { count, desc } from "drizzle-orm";
import { ShieldAlert, Users, BookOpenCheck, ClipboardList, Inbox } from "lucide-react";
import { getDb } from "@/db";
import { attempts, contributions, tests, users } from "@/db/schema";
import { getCurrentProfile } from "@/lib/profile";
import { PageHead, SectionTitle } from "@/components/ui";
import { DeleteUserButton } from "@/components/delete-user-button";
import { changeRole, deleteUser, reviewContribution } from "./actions";
export const dynamic = "force-dynamic";

const ROLES = ["STUDENT", "CONTRIBUTOR", "REVIEWER", "ADMIN"] as const;

export default async function AdminPage() {
  const me = await getCurrentProfile();
  if (!me || me.role !== "ADMIN") {
    return (
      <div className="mx-auto max-w-xl space-y-6 text-center">
        <span className="mx-auto grid h-16 w-16 place-items-center rounded-3xl bg-rose-100 text-rose-700"><ShieldAlert size={30} /></span>
        <PageHead title="Admin only" sub="This panel is for ADMIN accounts. Sign in with an admin email (set via ADMIN_EMAILS), or ask an admin to upgrade your role." />
        <Link href={me ? "/dashboard" : "/auth/sign-in"} className="btn bg-pine-900 text-white">{me ? "Back to dashboard" : "Sign in"}</Link>
      </div>
    );
  }
  const db = getDb();
  let userRows: (typeof users.$inferSelect)[] = [];
  let contribRows: (typeof contributions.$inferSelect)[] = [];
  let stats = { users: 0, tests: 0, attempts: 0, contributions: 0 };
  let byRole: Record<string, number> = {};
  if (db) {
    try {
      userRows = await db.select().from(users).orderBy(desc(users.createdAt)).limit(200);
      contribRows = await db.select().from(contributions).orderBy(desc(contributions.createdAt)).limit(50);
      const c = async (t: typeof users | typeof tests | typeof attempts | typeof contributions) =>
        (await db.select({ value: count() }).from(t))[0]?.value ?? 0;
      stats = { users: await c(users), tests: await c(tests), attempts: await c(attempts), contributions: await c(contributions) };
      for (const u of userRows) byRole[u.role] = (byRole[u.role] ?? 0) + 1;
    } catch { /* graceful fallback below */ }
  }
  const cards = [
    { icon: Users, label: "Users", value: stats.users, sub: ROLES.map((r) => `${r} ${byRole[r] ?? 0}`).join(" · ") },
    { icon: BookOpenCheck, label: "Tests", value: stats.tests, sub: "in database" },
    { icon: ClipboardList, label: "Attempts", value: stats.attempts, sub: "submitted / started" },
    { icon: Inbox, label: "Contributions", value: stats.contributions, sub: `${contribRows.filter((x) => x.status === "IN_REVIEW").length} awaiting review` },
  ];
  return (
    <div className="space-y-6">
      <PageHead title="Admin panel" sub={`Signed in as ${me.email} · ADMIN`} action={!db ? <span className="chip bg-rose-100 text-rose-800 ring-1 ring-rose-200">No database</span> : undefined} />
      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {cards.map(({ icon: Icon, label, value, sub }) => (
          <div key={label} className="card p-5">
            <span className="grid h-10 w-10 place-items-center rounded-2xl bg-emerald-100 text-emerald-800"><Icon size={19} /></span>
            <p className="mt-3 text-xs font-bold uppercase tracking-wide text-zinc-500">{label}</p>
            <p className="text-2xl font-black">{value.toLocaleString()}</p>
            <p className="text-xs text-zinc-500">{sub}</p>
          </div>
        ))}
      </section>

      <section className="card overflow-x-auto p-6">
        <SectionTitle>Users &amp; roles</SectionTitle>
        <p className="mt-1.5 text-sm leading-6 text-zinc-500">
          Change a role with the dropdown + <b>Save role</b>. <b>Delete</b> removes the app profile and all their
          attempts, answers, vocabulary progress and contributions. Their Neon Auth login account remains —
          if they sign in again, a fresh STUDENT profile is created (ADMIN only if in ADMIN_EMAILS).
        </p>
        {userRows.length === 0 ? <p className="mt-3 text-sm text-zinc-500">No users yet{db ? "" : " (DATABASE_URL not set)"}.</p> : (
          <table className="mt-4 w-full min-w-[820px] text-left text-sm">
            <thead><tr className="text-xs uppercase tracking-wide text-zinc-500">
              <th className="py-2 pr-3">User</th><th className="py-2 pr-3">Role</th><th className="py-2 pr-3">Target</th><th className="py-2 pr-3">XP</th><th className="py-2 pr-3">Change role</th><th className="py-2">Delete user</th>
            </tr></thead>
            <tbody>
              {userRows.map((u) => (
                <tr key={u.id} className="border-t border-zinc-100">
                  <td className="py-3 pr-3"><span className="font-medium">{u.name ?? "—"}</span><span className="block text-xs text-zinc-500">{u.email}{u.id === me.id ? " (you)" : ""}</span></td>
                  <td className="py-3 pr-3"><span className="chip bg-emerald-100 text-emerald-800">{u.role}</span></td>
                  <td className="py-3 pr-3">{u.targetBand?.toFixed(1) ?? "—"}</td>
                  <td className="py-3 pr-3">{u.xp.toLocaleString()}</td>
                  <td className="py-3">
                    {u.id === me.id ? <span className="text-xs text-zinc-400">your role (cannot change self)</span> : (
                      <form action={changeRole} className="flex items-center gap-2">
                        <input type="hidden" name="userId" value={u.id} />
                        <label className="sr-only" htmlFor={`role-${u.id}`}>Role for {u.email}</label>
                        <select id={`role-${u.id}`} name="role" defaultValue={u.role} className="input py-1.5">
                          {ROLES.map((r) => <option key={r} value={r}>{r}</option>)}
                        </select>
                        <button className="btn bg-pine-900 px-4 py-1.5 text-white">Save role</button>
                      </form>
                    )}
                  </td>
                  <td className="py-3">
                    {u.id === me.id
                      ? <span className="text-xs text-zinc-400">cannot delete self</span>
                      : <DeleteUserButton userId={u.id} email={u.email} action={deleteUser} />}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>

      <section className="card p-6">
        <SectionTitle>Contribution review</SectionTitle>
        {contribRows.length === 0 ? <p className="mt-3 text-sm text-zinc-500">No contributions yet.</p> : (
          <ul className="mt-4 space-y-2.5">
            {contribRows.map((x) => (
              <li key={x.id} className="flex flex-wrap items-center gap-3 rounded-2xl bg-zinc-50 p-3 ring-1 ring-zinc-100">
                <span className="min-w-0"><span className="block truncate text-sm font-medium">{x.title}</span>
                <span className="text-xs text-zinc-500">{x.kind} · {new Date(x.createdAt).toLocaleDateString()}</span></span>
                <span className="chip ml-auto bg-amber-100 text-amber-800">{x.status}</span>
                {x.status === "IN_REVIEW" && (
                  <form action={reviewContribution} className="flex gap-2">
                    <input type="hidden" name="id" value={x.id} />
                    <button name="decision" value="approve" className="btn bg-emerald-600 px-4 py-1.5 text-white">Approve</button>
                    <button name="decision" value="reject" className="btn bg-white px-4 py-1.5 text-rose-700 ring-1 ring-rose-200">Reject</button>
                  </form>
                )}
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
