"use client";
import { useState } from "react";
import { track } from "./track";

export default function ContactForm({ siteId }: { siteId: string }) {
  const [sent, setSent] = useState(false);
  if (sent) return <p className="rounded-xl bg-emerald-50 p-6 text-emerald-700">Thanks! Your message has been sent. We reply within one business day.</p>;
  const cls = "w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-emerald-500";
  return (
    <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); track(siteId, "contact_submit"); setSent(true); }}>
      <div><label className="mb-1 block text-sm font-medium">Name</label><input required className={cls} /></div>
      <div><label className="mb-1 block text-sm font-medium">Email</label><input required type="email" className={cls} /></div>
      <div><label className="mb-1 block text-sm font-medium">Message</label><textarea required rows={5} className={cls} /></div>
      <button className="btn bg-emerald-600 text-white hover:bg-emerald-700">Send message</button>
    </form>
  );
}
