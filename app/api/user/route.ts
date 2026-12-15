import { NextResponse } from "next/server";
import { err, getUser } from "@/lib/auth";
import { getActiveSession, getWebsiteByUser } from "@/lib/data";

export async function GET() {
  const user = await getUser();
  if (!user) return err("Unauthorized", 401);
  return NextResponse.json({ user, website: getWebsiteByUser(user.id), activeSession: getActiveSession(user.id) ?? null });
}
