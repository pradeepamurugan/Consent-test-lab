export function track(siteId: string, type: string, detail = "") {
  try {
    fetch("/api/track", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ siteId, type, detail }), keepalive: true }).catch(() => {});
  } catch {}
}
