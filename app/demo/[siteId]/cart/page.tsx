import CartView from "@/components/demo/CartView";

export default async function Cart({ params }: { params: Promise<{ siteId: string }> }) {
  const { siteId } = await params;
  return <div className="mx-auto max-w-3xl px-4 py-10"><h1 className="mb-6 text-3xl font-bold">Your cart</h1><CartView siteId={siteId} /></div>;
}
