"use client";
import { useState } from "react";
import { readCart, writeCart } from "./cart";
import { track } from "./track";

export default function AddToCart({ siteId, id, name, large }: { siteId: string; id: string; name: string; large?: boolean }) {
  const [added, setAdded] = useState(false);
  return (
    <button
      className={`btn bg-emerald-600 text-white hover:bg-emerald-700 ${large ? "px-6 py-3" : ""}`}
      onClick={() => {
        const c = readCart();
        c[id] = (c[id] || 0) + 1;
        writeCart(c);
        track(siteId, "add_to_cart", name);
        setAdded(true);
        setTimeout(() => setAdded(false), 1200);
      }}
    >
      {added ? "Added ✓" : "Add to cart"}
    </button>
  );
}
