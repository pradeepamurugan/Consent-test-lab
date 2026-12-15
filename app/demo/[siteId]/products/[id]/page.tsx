import Link from "next/link";
import { notFound } from "next/navigation";
import { getProduct, products } from "@/lib/products";
import AddToCart from "@/components/demo/AddToCart";
import ProductCard from "@/components/demo/ProductCard";

export default async function ProductPage({ params }: { params: Promise<{ siteId: string; id: string }> }) {
  const { siteId, id } = await params;
  const p = getProduct(id);
  if (!p) notFound();
  const related = products.filter((x) => x.category === p.category && x.id !== p.id).slice(0, 3);
  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <Link href={`/demo/${siteId}/products`} className="text-sm text-emerald-700 hover:underline">← Back to products</Link>
      <div className="mt-4 grid gap-8 md:grid-cols-2">
        <div className={`${p.bg} flex h-80 items-center justify-center rounded-3xl text-9xl`}>{p.emoji}</div>
        <div>
          <p className="text-sm font-medium text-emerald-700">{p.category}</p>
          <h1 className="mt-1 text-3xl font-bold">{p.name}</h1>
          <p className="mt-1 text-yellow-500">★★★★★ <span className="text-sm text-slate-500">(128 reviews)</span></p>
          <p className="mt-4 text-3xl font-bold">${p.price.toFixed(2)}</p>
          <p className="mt-4 text-slate-600">{p.description}</p>
          <ul className="mt-4 list-disc space-y-1 pl-5 text-sm text-slate-600"><li>Free shipping over $50</li><li>30-day returns</li><li>1-year warranty</li></ul>
          <div className="mt-6"><AddToCart siteId={siteId} id={p.id} name={p.name} large /></div>
        </div>
      </div>
      {related.length > 0 && (
        <div className="mt-14"><h2 className="mb-4 text-xl font-bold">You might also like</h2>
          <div className="grid gap-5 sm:grid-cols-3">{related.map((r) => <ProductCard key={r.id} p={r} siteId={siteId} />)}</div></div>
      )}
    </div>
  );
}
