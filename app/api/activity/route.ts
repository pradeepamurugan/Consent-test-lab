import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { err, getUser } from "@/lib/auth";
import { logActivity } from "@/lib/data";

export async function GET(req: Request) {
  const u = await getUser();
  if (!u) return err("Unauthorized", 401);
  const q = new URL(req.url).searchParams;
  const limit = Math.min(Number(q.get("limit")) || 200, 500);
  const session = q.get("session");
  const base = "SELECT a.*, t.label AS session_label FROM activity a LEFT JOIN test_sessions t ON t.id=a.session_id WHERE a.user_id=?";
  const rows = session
    ? db.prepare(base + " AND a.session_id=? ORDER BY a.id DESC LIMIT ?").all(u.id, Number(session), limit)
    : db.prepare(base + " ORDER BY a.id DESC LIMIT ?").all(u.id, limit);
  return NextResponse.json({ activity: rows });
}

export async function POST(req: Request) {
  const u = await getUser();
  if (!u) return err("Unauthorized", 401);
  const b = await req.json().catch(() => ({}));
  const type = String(b.type ?? "").trim();
  if (!type) return err("type is required");
  logActivity(u.id, "dashboard", type, String(b.detail ?? ""));
  return NextResponse.json({ ok: true });
}
