import { NextResponse } from "next/server";
import { err } from "@/lib/auth";
import { getWebsiteById, logActivity } from "@/lib/data";

// Public endpoint: the demo website reports visitor events here.
export async function POST(req: Request) {
  const b = await req.json().catch(() => ({}));
  const site = getWebsiteById(String(b.siteId ?? ""));
  if (!site) return err("Unknown site", 404);
  const type = String(b.type ?? "").trim();
  if (!type) return err("type is required");
  logActivity(site.user_id, "demo-site", type, String(b.detail ?? ""));
  return NextResponse.json({ ok: true });
}
