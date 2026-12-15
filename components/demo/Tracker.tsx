"use client";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { track } from "./track";

const rand = () => Math.random().toString(36).slice(2, 12);

// Simulates a typical shop: sets functional, analytics and marketing cookies plus local storage entries
// so a consent platform has something to block / manage.
export default function Tracker({ siteId }: { siteId: string }) {
  const path = usePathname();

  useEffect(() => {
    const set = (n: string, v: string, days: number) => { document.cookie = `${n}=${v}; path=/; max-age=${days * 86400}; SameSite=Lax`; };
    const has = (n: string) => document.cookie.split("; ").some((c) => c.startsWith(n + "="));
    if (!has("ds_visitor")) set("ds_visitor", "v_" + rand(), 365);
    if (!has("ds_analytics")) set("ds_analytics", `GA1.${Date.now()}.${rand()}`, 90);
    if (!has("ds_marketing")) set("ds_marketing", "fb_" + rand(), 30);
    try {
      const visits = Number(localStorage.getItem("demoshop_visits") || 0) + 1;
      localStorage.setItem("demoshop_visits", String(visits));
      if (!localStorage.getItem("demoshop_first_visit")) localStorage.setItem("demoshop_first_visit", new Date().toISOString());
      localStorage.setItem("demoshop_prefs", JSON.stringify({ currency: "USD", lang: "en" }));
    } catch {}
  }, []);

  useEffect(() => { track(siteId, "page_view", path.replace(`/demo/${siteId}`, "") || "/"); }, [path, siteId]);
  return null;
}
