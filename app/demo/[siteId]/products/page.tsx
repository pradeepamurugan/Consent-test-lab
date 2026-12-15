import Link from "next/link";
import { categories, products } from "@/lib/products";
import ProductCard from "@/components/demo/ProductCard";

export default async function Products({ params, searchParams }: { params: Promise<{ siteId: string }>; searchParams: Promise<{ cat?: string }> }) {
  const { siteId } = await params;
  const { cat } = await searchParams;
  const base = `/demo/${siteId}/products`;
  const list = cat ? products.filter((p) => p.category === cat) : products;
  const pill = (active: boolean) => `rounded-full border px-4 py-1.5 text-sm font-medium ${active ? "border-emerald-600 bg-emerald-600 text-white" : "border-slate-300 hover:border-emerald-500"}`;
  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <h1 className="text-3xl font-bold">Products</h1>
      <div className="my-5 flex flex-wrap gap-2">
        <Link href={base} className={pill(!cat)}>All</Link>
        {categories.map((c) => <Link key={c} href={`${base}?cat=${c}`} className={pill(cat === c)}>{c}</Link>)}
      </div>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{list.map((p) => <ProductCard key={p.id} p={p} siteId={siteId} />)}</div>
    </div>
  );
}
