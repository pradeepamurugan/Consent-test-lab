import Link from "next/link";
import type { Product } from "@/lib/products";
import AddToCart from "./AddToCart";

export default function ProductCard({ p, siteId }: { p: Product; siteId: string }) {
  const href = `/demo/${siteId}/products/${p.id}`;
  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white transition hover:shadow-md">
      <Link href={href} className={`${p.bg} flex h-44 items-center justify-center text-6xl`}>{p.emoji}</Link>
      <div className="p-4">
        <p className="text-xs font-medium text-emerald-700">{p.category}</p>
        <Link href={href} className="font-semibold hover:underline">{p.name}</Link>
        <div className="mt-3 flex items-center justify-between">
          <span className="font-bold">${p.price.toFixed(2)}</span>
          <AddToCart siteId={siteId} id={p.id} name={p.name} />
        </div>
      </div>
    </div>
  );
}
