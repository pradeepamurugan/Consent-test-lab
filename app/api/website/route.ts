import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { err, getUser } from "@/lib/auth";
import { getWebsiteByUser, logActivity } from "@/lib/data";

export async function GET() {
  const u = await getUser();
  if (!u) return err("Unauthorized", 401);
  return NextResponse.json({ website: getWebsiteByUser(u.id) });
}

export async function PUT(req: Request) {
  const u = await getUser();
  if (!u) return err("Unauthorized", 401);
  const b = await req.json().catch(() => ({}));
  const name = String(b.name ?? "").trim();
  const scriptUrl = String(b.scriptUrl ?? "").trim();
  if (name.length < 1 || name.length > 60) return err("Website name must be 1-60 characters");
  if (scriptUrl && !/^(https?:)?\/\/[^\s"'<>]+$/i.test(scriptUrl)) return err("Script URL must start with http://, https:// or //");
  db.prepare("UPDATE websites SET name=?, script_url=? WHERE user_id=?").run(name, scriptUrl, u.id);
  logActivity(u.id, "dashboard", "website_updated", `${name}${scriptUrl ? " | script: " + scriptUrl : ""}`);
  return NextResponse.json({ website: getWebsiteByUser(u.id) });
}
