import ContactForm from "@/components/demo/ContactForm";

export default async function Contact({ params }: { params: Promise<{ siteId: string }> }) {
  const { siteId } = await params;
  return (
    <div className="mx-auto grid max-w-5xl gap-10 px-4 py-12 md:grid-cols-2">
      <div>
        <h1 className="text-3xl font-bold">Contact us</h1>
        <p className="mt-3 text-slate-600">Questions about an order or a product? Send us a message.</p>
        <ul className="mt-6 space-y-2 text-sm text-slate-600"><li>📧 support@demoshop.test</li><li>📞 +1 (555) 010-0199</li><li>📍 123 Market Street, Springfield</li><li>🕘 Mon–Sun, 9am–6pm</li></ul>
      </div>
      <ContactForm siteId={siteId} />
    </div>
  );
}
