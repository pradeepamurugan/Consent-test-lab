import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { err, getUser } from "@/lib/auth";
import { endSession, getActiveSession, logActivity, startSession } from "@/lib/data";

export async function GET() {
  const u = await getUser();
  if (!u) return err("Unauthorized", 401);
  const sessions = db.prepare(
    "SELECT s.*, (SELECT COUNT(*) FROM activity a WHERE a.session_id=s.id) AS events FROM test_sessions s WHERE s.user_id=? ORDER BY s.id DESC"
  ).all(u.id);
  return NextResponse.json({ sessions });
}

export async function POST(req: Request) {
  const u = await getUser();
  if (!u) return err("Unauthorized", 401);
  const b = await req.json().catch(() => ({}));
  if (b.action === "start") {
    const id = startSession(u.id, typeof b.label === "string" ? b.label : undefined);
    return NextResponse.json({ ok: true, id });
  }
  if (b.action === "end") {
    const a = getActiveSession(u.id);
    if (!a) return err("No active session");
    endSession(u.id);
    logActivity(u.id, "dashboard", "session_ended", a.label, a.id);
    return NextResponse.json({ ok: true });
  }
  return err("Unknown action");
}
