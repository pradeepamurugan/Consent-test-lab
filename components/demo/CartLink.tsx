"use client";
import Link from "next/link";
import { useCart } from "./cart";

export default function CartLink({ base }: { base: string }) {
  const count = Object.values(useCart()).reduce((a, b) => a + b, 0);
  return (
    <Link href={`${base}/cart`} className="rounded-lg bg-slate-100 px-3 py-1.5 text-sm font-medium hover:bg-slate-200">
      🛒 Cart ({count})
    </Link>
  );
}
