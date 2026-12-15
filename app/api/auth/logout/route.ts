import { NextResponse } from "next/server";
import { destroySession, getUser } from "@/lib/auth";
import { logActivity } from "@/lib/data";

export async function POST() {
  const u = await getUser();
  if (u) logActivity(u.id, "dashboard", "logout", u.email);
  await destroySession();
  return NextResponse.json({ ok: true });
}
