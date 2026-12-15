import Link from "next/link";
import { notFound } from "next/navigation";
import { getWebsiteById } from "@/lib/data";
import { categories, products } from "@/lib/products";
import ProductCard from "@/components/demo/ProductCard";
import Newsletter from "@/components/demo/Newsletter";

export default async function Home({ params }: { params: Promise<{ siteId: string }> }) {
  const { siteId } = await params;
  const site = getWebsiteById(siteId);
  if (!site) notFound();
  const base = `/demo/${siteId}`;
  return (
    <>
      <section className="bg-gradient-to-br from-emerald-50 to-sky-50 px-4 py-20 text-center">
        <p className="text-sm font-semibold uppercase tracking-wide text-emerald-700">Welcome to {site.name}</p>
        <h1 className="mx-auto mt-3 max-w-2xl text-4xl font-extrabold md:text-5xl">Everyday essentials, thoughtfully made.</h1>
        <p className="mx-auto mt-4 max-w-xl text-slate-600">Shoes, tech and home goods you&apos;ll actually use. Free shipping on orders over $50.</p>
        <div className="mt-8 flex justify-center gap-3">
          <Link href={`${base}/products`} className="btn bg-emerald-600 px-6 py-3 text-white hover:bg-emerald-700">Shop now</Link>
          <Link href={`${base}/about`} className="btn border border-slate-300 bg-white px-6 py-3 hover:bg-slate-50">Our story</Link>
        </div>
      </section>
      <section className="mx-auto grid max-w-6xl gap-4 px-4 py-10 sm:grid-cols-3">
        {categories.map((c) => (
          <Link key={c} href={`${base}/products?cat=${c}`} className="rounded-2xl border border-slate-200 p-6 text-center font-semibold hover:border-emerald-400 hover:shadow">Shop {c} →</Link>
        ))}
      </section>
      <section className="mx-auto max-w-6xl px-4 pb-12">
        <h2 className="mb-5 text-2xl font-bold">Featured products</h2>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{products.slice(0, 4).map((p) => <ProductCard key={p.id} p={p} siteId={siteId} />)}</div>
      </section>
      <section className="mx-auto grid max-w-6xl gap-4 px-4 pb-12 text-center sm:grid-cols-3">
        {[["🚚", "Free shipping", "On orders over $50"], ["↩️", "30-day returns", "No questions asked"], ["💬", "Friendly support", "We're here 7 days a week"]].map(([i, t, d]) => (
          <div key={t} className="rounded-2xl bg-slate-50 p-6"><div className="text-3xl">{i}</div><p className="mt-2 font-semibold">{t}</p><p className="text-sm text-slate-500">{d}</p></div>
        ))}
      </section>
      <Newsletter siteId={siteId} />
    </>
  );
}
