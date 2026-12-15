"use client";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { fmt } from "@/lib/format";
import type { TestSession } from "@/lib/data";

const post = (body: unknown) =>
  fetch("/api/sessions", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });

export default function Sessions() {
  const [sessions, setSessions] = useState<TestSession[]>([]);
  const [label, setLabel] = useState("");
  const load = useCallback(() => fetch("/api/sessions").then((r) => r.json()).then((d) => setSessions(d.sessions)), []);
  useEffect(() => { load(); }, [load]);
  const active = sessions.find((s) => !s.ended_at);

  return (
    <div className="space-y-6">
      <div><h1 className="text-2xl font-bold">Sessions</h1><p className="text-slate-500">Group your test runs. New activity is attached to the active session.</p></div>
      <div className="card flex flex-wrap items-end gap-3">
        <div className="min-w-48 flex-1"><label className="label">New session label (optional)</label><input className="input" value={label} onChange={(e) => setLabel(e.target.value)} placeholder="e.g. Accept all cookies" maxLength={60} /></div>
        <button className="btn-primary" onClick={async () => { await post({ action: "start", label }); setLabel(""); load(); }}>Start new session</button>
        <button className="btn-secondary" disabled={!active} onClick={async () => { await post({ action: "end" }); load(); }}>End active session</button>
      </div>
      <div className="card overflow-x-auto">
        <h2 className="mb-3 font-semibold">Testing history</h2>
        <table className="w-full min-w-[560px] text-left text-sm">
          <thead className="text-xs uppercase text-slate-500"><tr><th className="pb-2">Session</th><th>Started</th><th>Ended</th><th>Events</th><th></th></tr></thead>
          <tbody>
            {sessions.map((s) => (
              <tr key={s.id} className="border-t border-slate-100">
                <td className="py-2 font-medium">{s.label} {!s.ended_at && <span className="ml-1 rounded-full bg-indigo-100 px-2 py-0.5 text-xs text-indigo-700">active</span>}</td>
                <td>{fmt(s.started_at)}</td><td>{fmt(s.ended_at)}</td><td>{s.events}</td>
                <td className="text-right"><Link className="text-indigo-600 hover:underline" href={`/dashboard/activity?session=${s.id}`}>View activity</Link></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
