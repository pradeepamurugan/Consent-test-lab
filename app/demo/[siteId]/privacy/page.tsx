const cookies = [
  ["ds_visitor", "Necessary", "Anonymous visitor identifier", "1 year"],
  ["ds_analytics", "Analytics", "Measures visits and page usage", "90 days"],
  ["ds_marketing", "Marketing", "Used for ad personalisation", "30 days"],
];

export default function Privacy() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <h1 className="text-3xl font-bold">Privacy Policy</h1>
      <p className="mt-2 text-sm text-slate-500">Last updated: January 1, 2026</p>
      <div className="mt-6 space-y-6 text-slate-600">
        <section><h2 className="text-lg font-semibold text-slate-900">1. Information we collect</h2><p className="mt-1">We collect information you provide (such as name, email and messages) and technical data collected automatically through cookies and local storage.</p></section>
        <section><h2 className="text-lg font-semibold text-slate-900">2. Cookies and local storage</h2><p className="mt-1">We use the following cookies. You can manage your choices through our consent banner at any time.</p>
          <div className="mt-3 overflow-x-auto"><table className="w-full text-left text-sm"><thead className="bg-slate-100"><tr><th className="p-2">Name</th><th>Category</th><th>Purpose</th><th>Duration</th></tr></thead>
            <tbody>{cookies.map((c) => <tr key={c[0]} className="border-t"><td className="p-2 font-mono">{c[0]}</td><td>{c[1]}</td><td>{c[2]}</td><td>{c[3]}</td></tr>)}</tbody></table></div>
          <p className="mt-3">Local storage keys: <span className="font-mono">demoshop_cart</span>, <span className="font-mono">demoshop_visits</span>, <span className="font-mono">demoshop_first_visit</span>, <span className="font-mono">demoshop_prefs</span>.</p></section>
        <section><h2 className="text-lg font-semibold text-slate-900">3. How we use data</h2><p className="mt-1">To process orders, improve the shop, answer your enquiries and, with your consent, for analytics and marketing.</p></section>
        <section><h2 className="text-lg font-semibold text-slate-900">4. Your rights</h2><p className="mt-1">You may access, correct or delete your data and withdraw consent at any time by contacting privacy@demoshop.test.</p></section>
        <p className="text-sm text-slate-500">This is a fictional policy for a demo website.</p>
      </div>
    </div>
  );
}
