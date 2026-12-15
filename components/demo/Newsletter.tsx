"use client";
import { useState } from "react";
import { track } from "./track";

export default function Newsletter({ siteId }: { siteId: string }) {
  const [done, setDone] = useState(false);
  return (
    <section className="bg-emerald-600 px-4 py-12 text-center text-white">
      <h2 className="text-2xl font-bold">Get 10% off your first order</h2>
      <p className="mt-1 text-emerald-100">Join our newsletter for new arrivals and offers.</p>
      {done ? <p className="mt-5 font-medium">Thanks for subscribing! 🎉</p> : (
        <form className="mx-auto mt-5 flex max-w-md gap-2" onSubmit={(e) => { e.preventDefault(); track(siteId, "newsletter_signup"); setDone(true); }}>
          <input type="email" required placeholder="you@example.com" className="min-w-0 flex-1 rounded-lg px-3 py-2 text-slate-900 outline-none" />
          <button className="btn bg-slate-900 text-white hover:bg-slate-800">Subscribe</button>
        </form>
      )}
    </section>
  );
}
