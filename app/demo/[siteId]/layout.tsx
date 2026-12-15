import Link from "next/link";
import Script from "next/script";
import { notFound } from "next/navigation";
import { getWebsiteById } from "@/lib/data";
import Tracker from "@/components/demo/Tracker";
import CartLink from "@/components/demo/CartLink";

export const dynamic = "force-dynamic";

export default async function DemoLayout({ children, params }: { children: React.ReactNode; params: Promise<{ siteId: string }> }) {
  const { siteId } = await params;
  const site = getWebsiteById(siteId);
  if (!site) notFound();
  const base = `/demo/${siteId}`;
  const nav = [["Home", ""], ["Products", "/products"], ["About", "/about"], ["Contact", "/contact"], ["Privacy Policy", "/privacy"]];

  return (
    <div className="flex min-h-screen flex-col bg-white">
      {site.script_url && <Script src={site.script_url} strategy="afterInteractive" />}
      <Tracker siteId={siteId} />
      <header className="sticky top-0 z-10 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3">
          <Link href={base} className="text-xl font-bold text-emerald-700">🛍️ {site.name}</Link>
          <nav className="flex flex-wrap items-center gap-4 text-sm font-medium text-slate-600">
            {nav.map(([l, p]) => <Link key={l} href={base + p} className="hover:text-emerald-700">{l}</Link>)}
            <CartLink base={base} />
          </nav>
        </div>
      </header>
      <main className="flex-1">{children}</main>
      <footer className="border-t border-slate-200 bg-slate-50 py-6 text-center text-sm text-slate-500">
        © {new Date().getFullYear()} {site.name} · Demo website for consent testing · <Link href={`${base}/privacy`} className="underline">Privacy Policy</Link>
      </footer>
    </div>
  );
}
