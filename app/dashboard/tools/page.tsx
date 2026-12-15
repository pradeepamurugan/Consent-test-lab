"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { clearCookies, clearStorage, listCookies, listStorage } from "@/lib/browser";

const post = (url: string, body: unknown) =>
  fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });

export default function Tools() {
  const [siteId, setSiteId] = useState("");
  const [cookies, setCookies] = useState<{ name: string; value: string }[]>([]);
  const [storage, setStorage] = useState<{ key: string; value: string }[]>([]);
  const [msg, setMsg] = useState("");
  const frame = useRef<HTMLIFrameElement>(null);

  const refresh = useCallback(() => { setCookies(listCookies()); setStorage(listStorage()); }, []);
  useEffect(() => {
    fetch("/api/website").then((r) => r.json()).then((d) => setSiteId(d.website.id));
    refresh();
    const t = setInterval(refresh, 2000);
    return () => clearInterval(t);
  }, [refresh]);

  const log = (type: string, detail = "") => post("/api/activity", { type, detail });
  const flash = (t: string) => { setMsg(t); setTimeout(() => setMsg(""), 2500); refresh(); };
  const reloadFrame = () => frame.current?.contentWindow?.location.replace(`/demo/${siteId}`);

  const actions = {
    fresh: async () => {
      const c = clearCookies(), s = clearStorage();
      await post("/api/sessions", { action: "start" });
      await log("fresh_visitor", `cleared ${c} cookies, ${s} storage items`);
      reloadFrame();
      flash("Fresh visitor session started");
    },
    reload: () => { frame.current?.contentWindow?.location.reload(); log("website_reload"); flash("Website reloaded"); },
    cookies: () => { const n = clearCookies(); log("cookies_cleared", `${n} cookies`); flash(`Cleared ${n} cookies`); },
    storage: () => { const n = clearStorage(); log("local_storage_cleared", `${n} items`); flash(`Cleared ${n} local storage items`); },
  };

  return (
    <div className="space-y-6">
      <div><h1 className="text-2xl font-bold">Testing Tools</h1><p className="text-slate-500">Reset the visitor state and watch cookies and storage update live.</p></div>

      <div className="card flex flex-wrap items-center gap-2">
        <button className="btn-primary" onClick={actions.fresh} disabled={!siteId}>Start fresh visitor session</button>
        <button className="btn-secondary" onClick={actions.reload} disabled={!siteId}>Reload website</button>
        <button className="btn-danger" onClick={actions.cookies}>Clear demo cookies</button>
        <button className="btn-danger" onClick={actions.storage}>Clear local storage</button>
        {siteId && <a className="btn-secondary" href={`/demo/${siteId}`} target="_blank">Open in new tab ↗</a>}
        {msg && <span className="text-sm font-medium text-emerald-600">{msg}</span>}
      </div>

      <div className="grid gap-4 xl:grid-cols-5">
        <div className="card xl:col-span-3">
          <h2 className="mb-3 font-semibold">Website preview</h2>
          {siteId ? <iframe ref={frame} src={`/demo/${siteId}`} title="Preview" className="h-[560px] w-full rounded-lg border border-slate-200" /> : <p className="text-sm text-slate-500">Loading…</p>}
        </div>
        <div className="space-y-4 xl:col-span-2">
          <div className="card">
            <h2 className="mb-1 font-semibold">Browser cookies ({cookies.length})</h2>
            <p className="mb-2 text-xs text-slate-500">Cookies readable by JavaScript. The HttpOnly login cookie is hidden and never cleared.</p>
            <Table empty="No cookies" rows={cookies.map((c) => [c.name, c.value])} />
          </div>
          <div className="card">
            <h2 className="mb-2 font-semibold">Local storage ({storage.length})</h2>
            <Table empty="Local storage is empty" rows={storage.map((s) => [s.key, s.value])} />
          </div>
        </div>
      </div>
    </div>
  );
}

function Table({ rows, empty }: { rows: string[][]; empty: string }) {
  if (!rows.length) return <p className="text-sm text-slate-500">{empty}</p>;
  return (
    <div className="max-h-64 overflow-auto">
      <table className="w-full text-left text-xs">
        <tbody>
          {rows.map(([k, v]) => (
            <tr key={k} className="border-t border-slate-100">
              <td className="py-1.5 pr-2 font-mono font-medium">{k}</td>
              <td className="break-all py-1.5 font-mono text-slate-500">{v.length > 80 ? v.slice(0, 80) + "…" : v}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
