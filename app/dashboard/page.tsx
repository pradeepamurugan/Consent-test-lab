import Link from "next/link";
import { db } from "@/lib/db";
import { getUser } from "@/lib/auth";
import { Activity, getActiveSession, getWebsiteByUser } from "@/lib/data";
import { fmt } from "@/lib/format";

export const dynamic = "force-dynamic";

export default async function Overview() {
  const user = (await getUser())!;
  const site = getWebsiteByUser(user.id)!;
  const active = getActiveSession(user.id);
  const count = (sql: string) => (db.prepare(sql).get(user.id) as { c: number }).c;
  const stats = [
    ["Total events", count("SELECT COUNT(*) c FROM activity WHERE user_id=?")],
    ["Page views", count("SELECT COUNT(*) c FROM activity WHERE user_id=? AND type='page_view'")],
    ["Test sessions", count("SELECT COUNT(*) c FROM test_sessions WHERE user_id=?")],
  ];
  const recent = db.prepare("SELECT * FROM activity WHERE user_id=? ORDER BY id DESC LIMIT 6").all(user.id) as Activity[];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Welcome, {user.name.split(" ")[0]} 👋</h1>
        <p className="text-slate-500">Test your TruePrivacy consent setup on {site.name}.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <div className="card">
          <h2 className="text-sm font-semibold text-slate-500">Profile</h2>
          <p className="mt-2 font-medium">{user.name}</p>
          <p className="text-sm text-slate-500">{user.email}</p>
          <p className="mt-2 text-xs text-slate-400">Joined {fmt(user.created_at)}</p>
        </div>
        <div className="card">
          <h2 className="text-sm font-semibold text-slate-500">Website testing status</h2>
          <p className="mt-2 font-medium">{site.name} <span className="ml-1 rounded-full bg-emerald-100 px-2 py-0.5 text-xs text-emerald-700">Live</span></p>
          <p className="mt-1 text-sm text-slate-500">
            TruePrivacy script:{" "}
            {site.script_url ? <span className="text-emerald-600">configured</span> : <Link href="/dashboard/website" className="text-amber-600 underline">not configured</Link>}
          </p>
          <p className="mt-1 text-sm text-slate-500">Session: {active ? <span className="text-indigo-600">{active.label} (active)</span> : "none active"}</p>
        </div>
        <div className="card">
          <h2 className="text-sm font-semibold text-slate-500">Quick actions</h2>
          <div className="mt-3 flex flex-col gap-2">
            <a href={`/demo/${site.id}`} target="_blank" className="btn-primary">Open public website ↗</a>
            <Link href="/dashboard/tools" className="btn-secondary">Open testing tools</Link>
          </div>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        {stats.map(([label, n]) => (
          <div key={label as string} className="card"><p className="text-sm text-slate-500">{label}</p><p className="text-3xl font-bold">{n}</p></div>
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-5">
        <div className="card lg:col-span-3">
          <h2 className="mb-3 font-semibold">Website preview</h2>
          <iframe src={`/demo/${site.id}`} title="Preview" className="h-96 w-full rounded-lg border border-slate-200" />
        </div>
        <div className="card lg:col-span-2">
          <div className="mb-3 flex items-center justify-between"><h2 className="font-semibold">Testing activity</h2><Link href="/dashboard/activity" className="text-sm text-indigo-600">View all</Link></div>
          {recent.length === 0 && <p className="text-sm text-slate-500">No activity yet.</p>}
          <ul className="space-y-3">
            {recent.map((a) => (
              <li key={a.id} className="text-sm">
                <p><span className="font-medium">{a.type}</span> <span className="text-slate-500">{a.detail}</span></p>
                <p className="text-xs text-slate-400">{a.source} · {fmt(a.created_at)}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
