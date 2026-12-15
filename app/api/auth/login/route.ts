import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { createSession, err, verifyPassword } from "@/lib/auth";
import { logActivity } from "@/lib/data";

export async function POST(req: Request) {
  const b = await req.json().catch(() => ({}));
  const email = String(b.email ?? "").trim().toLowerCase();
  const password = String(b.password ?? "");
  const u = db.prepare("SELECT id,password_hash FROM users WHERE email=?").get(email) as { id: number; password_hash: string } | undefined;
  if (!u || !verifyPassword(password, u.password_hash)) return err("Invalid email or password", 401);
  await createSession(u.id);
  logActivity(u.id, "dashboard", "login", email);
  return NextResponse.json({ ok: true });
}
