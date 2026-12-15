"use client";
import Link from "next/link";
import { useState } from "react";
import { getProduct } from "@/lib/products";
import { useCart, writeCart } from "./cart";
import { track } from "./track";

export default function CartView({ siteId }: { siteId: string }) {
  const cart = useCart();
  const [ordered, setOrdered] = useState(false);
  const items = Object.entries(cart).map(([id, qty]) => ({ p: getProduct(id), qty })).filter((i) => i.p);
  const total = items.reduce((s, i) => s + i.p!.price * i.qty, 0);
  const change = (id: string, d: number) => { const c = { ...cart }; c[id] = (c[id] || 0) + d; if (c[id] <= 0) delete c[id]; writeCart(c); };

  if (ordered) return <div className="rounded-xl bg-emerald-50 p-8 text-center text-emerald-700"><p className="text-xl font-bold">Order placed 🎉</p><p className="mt-1">This is a demo — no payment was taken.</p><Link href={`/demo/${siteId}/products`} className="mt-4 inline-block underline">Continue shopping</Link></div>;
  if (!items.length) return <div className="py-12 text-center text-slate-500"><p>Your cart is empty.</p><Link href={`/demo/${siteId}/products`} className="mt-2 inline-block font-medium text-emerald-700 underline">Browse products</Link></div>;

  return (
    <div className="space-y-3">
      {items.map(({ p, qty }) => (
        <div key={p!.id} className="flex items-center gap-4 rounded-xl border border-slate-200 p-3">
          <div className={`${p!.bg} flex h-16 w-16 items-center justify-center rounded-lg text-3xl`}>{p!.emoji}</div>
          <div className="flex-1"><p className="font-medium">{p!.name}</p><p className="text-sm text-slate-500">${p!.price.toFixed(2)}</p></div>
          <div className="flex items-center gap-2">
            <button className="h-8 w-8 rounded-lg border" onClick={() => change(p!.id, -1)}>−</button><span className="w-5 text-center">{qty}</span><button className="h-8 w-8 rounded-lg border" onClick={() => change(p!.id, 1)}>+</button>
          </div>
        </div>
      ))}
      <div className="flex items-center justify-between pt-3">
        <p className="text-lg font-bold">Total: ${total.toFixed(2)}</p>
        <button className="btn bg-emerald-600 px-6 py-3 text-white hover:bg-emerald-700" onClick={() => { track(siteId, "checkout_completed", `$${total.toFixed(2)}`); writeCart({}); setOrdered(true); }}>Checkout</button>
      </div>
    </div>
  );
}
