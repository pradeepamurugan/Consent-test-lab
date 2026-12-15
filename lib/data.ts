import { db } from "./db";

export type User = { id: number; name: string; email: string; created_at: string };
export type Website = { id: string; user_id: number; name: string; script_url: string; created_at: string };
export type TestSession = { id: number; user_id: number; label: string; started_at: string; ended_at: string | null; events?: number };
export type Activity = { id: number; session_id: number | null; session_label?: string | null; source: string; type: string; detail: string; created_at: string };

const now = () => new Date().toISOString();

export const getWebsiteByUser = (uid: number) =>
  db.prepare("SELECT * FROM websites WHERE user_id=?").get(uid) as Website | undefined;
export const getWebsiteById = (id: string) =>
  db.prepare("SELECT * FROM websites WHERE id=?").get(id) as Website | undefined;
export const getActiveSession = (uid: number) =>
  db.prepare("SELECT * FROM test_sessions WHERE user_id=? AND ended_at IS NULL ORDER BY id DESC LIMIT 1").get(uid) as TestSession | undefined;

export function logActivity(uid: number, source: string, type: string, detail = "", sessionId?: number | null) {
  const sid = sessionId ?? getActiveSession(uid)?.id ?? null;
  db.prepare("INSERT INTO activity(user_id,session_id,source,type,detail,created_at) VALUES(?,?,?,?,?,?)")
    .run(uid, sid, source, type.slice(0, 50), detail.slice(0, 500), now());
}

export function endSession(uid: number) {
  db.prepare("UPDATE test_sessions SET ended_at=? WHERE user_id=? AND ended_at IS NULL").run(now(), uid);
}

export function startSession(uid: number, label?: string) {
  endSession(uid);
  const n = (db.prepare("SELECT COUNT(*) c FROM test_sessions WHERE user_id=?").get(uid) as { c: number }).c + 1;
  const name = label?.trim().slice(0, 60) || `Session ${n}`;
  const id = Number(db.prepare("INSERT INTO test_sessions(user_id,label,started_at) VALUES(?,?,?)").run(uid, name, now()).lastInsertRowid);
  logActivity(uid, "dashboard", "session_started", name, id);
  return id;
}
