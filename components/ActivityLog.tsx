"use client";
import { useCallback, useEffect, useState } from "react";
import { fmt } from "@/lib/format";
import type { Activity, TestSession } from "@/lib/data";

export default function ActivityLog({ initialSession }: { initialSession: string }) {
  const [session, setSession] = useState(initialSession);
  const [rows, setRows] = useState<Activity[]>([]);
  const [sessions, setSessions] = useState<TestSession[]>([]);

  const load = useCallback(() =>
    fetch(`/api/activity${session ? `?session=${session}` : ""}`).then((r) => r.json()).then((d) => setRows(d.activity)), [session]);
  useEffect(() => { fetch("/api/sessions").then((r) => r.json()).then((d) => setSessions(d.sessions)); }, []);
  useEffect(() => { load(); const t = setInterval(load, 3000); return () => clearInterval(t); }, [load]);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div><h1 className="text-2xl font-bold">Activity</h1><p className="text-slate-500">Live log of dashboard actions and demo website events.</p></div>
        <select className="input w-auto" value={session} onChange={(e) => setSession(e.target.value)}>
          <option value="">All sessions</option>
          {sessions.map((s) => <option key={s.id} value={s.id}>{s.label}</option>)}
        </select>
      </div>
      <div className="card overflow-x-auto">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead className="text-xs uppercase text-slate-500"><tr><th className="pb-2">Time</th><th>Source</th><th>Event</th><th>Detail</th><th>Session</th></tr></thead>
          <tbody>
            {rows.map((a) => (
              <tr key={a.id} className="border-t border-slate-100">
                <td className="whitespace-nowrap py-2 text-slate-500">{fmt(a.created_at)}</td>
                <td><span className={`rounded-full px-2 py-0.5 text-xs ${a.source === "demo-site" ? "bg-emerald-100 text-emerald-700" : "bg-indigo-100 text-indigo-700"}`}>{a.source}</span></td>
                <td className="font-medium">{a.type}</td><td className="text-slate-600">{a.detail}</td><td className="text-slate-500">{a.session_label ?? "—"}</td>
              </tr>
            ))}
            {rows.length === 0 && <tr><td colSpan={5} className="py-6 text-center text-slate-500">No activity yet.</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  );
}
