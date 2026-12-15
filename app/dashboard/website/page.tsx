"use client";
import { useEffect, useState } from "react";

type Site = { id: string; name: string; script_url: string };

export default function WebsitePage() {
  const [site, setSite] = useState<Site | null>(null);
  const [name, setName] = useState("");
  const [script, setScript] = useState("");
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [origin, setOrigin] = useState("");

  useEffect(() => {
    setOrigin(location.origin);
    fetch("/api/website").then((r) => r.json()).then((d) => { setSite(d.website); setName(d.website.name); setScript(d.website.script_url); });
  }, []);

  async function save(e: React.FormEvent) {
    e.preventDefault();
    const res = await fetch("/api/website", { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ name, scriptUrl: script }) });
    const d = await res.json();
    if (!res.ok) return setMsg({ ok: false, text: d.error });
    setSite(d.website);
    setMsg({ ok: true, text: "Saved. Reload the website to apply changes." });
  }

  if (!site) return <p className="text-slate-500">Loading…</p>;
  const url = `${origin}/demo/${site.id}`;

  return (
    <div className="space-y-6">
      <div><h1 className="text-2xl font-bold">Website</h1><p className="text-slate-500">Configure your demo website and attach the consent script.</p></div>
      <form onSubmit={save} className="card max-w-2xl space-y-4">
        <div><label className="label">Website name</label><input className="input" value={name} onChange={(e) => setName(e.target.value)} required maxLength={60} /></div>
        <div>
          <label className="label">TruePrivacy script URL (optional)</label>
          <input className="input" value={script} onChange={(e) => setScript(e.target.value)} placeholder="https://cdn.trueprivacy.example/consent.js" />
          <p className="mt-1 text-xs text-slate-500">Loaded on every page of the public demo website. Leave empty to test without a banner.</p>
        </div>
        {msg && <p className={`rounded-lg px-3 py-2 text-sm ${msg.ok ? "bg-emerald-50 text-emerald-700" : "bg-red-50 text-red-600"}`}>{msg.text}</p>}
        <button className="btn-primary">Save changes</button>
      </form>
      <div className="card max-w-2xl">
        <h2 className="font-semibold">Public testing website</h2>
        <p className="mt-1 break-all rounded-lg bg-slate-100 px-3 py-2 font-mono text-sm">{url}</p>
        <div className="mt-3 flex gap-2">
          <a className="btn-primary" href={url} target="_blank">Open website ↗</a>
          <button className="btn-secondary" onClick={() => navigator.clipboard.writeText(url).then(() => setMsg({ ok: true, text: "Link copied" }))}>Copy link</button>
        </div>
      </div>
    </div>
  );
}
