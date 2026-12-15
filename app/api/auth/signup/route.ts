import crypto from "crypto";
import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { createSession, err, hashPassword, passwordError, validEmail } from "@/lib/auth";
import { logActivity, startSession } from "@/lib/data";

export async function POST(req: Request) {
  const b = await req.json().catch(() => ({}));
  const name = String(b.name ?? "").trim();
  const email = String(b.email ?? "").trim().toLowerCase();
  const password = String(b.password ?? "");

  if (name.length < 2 || name.length > 80) return err("Name must be between 2 and 80 characters");
  if (!validEmail(email)) return err("Enter a valid email address");
  const pe = passwordError(password);
  if (pe) return err(pe);
  if (db.prepare("SELECT 1 FROM users WHERE email=?").get(email)) return err("An account with this email already exists", 409);

  const now = new Date().toISOString();
  const uid = Number(db.prepare("INSERT INTO users(name,email,password_hash,created_at) VALUES(?,?,?,?)")
    .run(name, email, hashPassword(password), now).lastInsertRowid);
  db.prepare("INSERT INTO websites(id,user_id,name,created_at) VALUES(?,?,?,?)")
    .run(crypto.randomBytes(4).toString("hex"), uid, "DemoShop", now);
  startSession(uid);
  logActivity(uid, "dashboard", "signup", email);
  await createSession(uid);
  return NextResponse.json({ ok: true });
}
