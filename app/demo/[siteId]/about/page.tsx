export default function About() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <h1 className="text-3xl font-bold">About us</h1>
      <p className="mt-4 text-slate-600">We started in a small garage in 2018 with one idea: make everyday products that are well designed, fairly priced and built to last.</p>
      <p className="mt-3 text-slate-600">Today we ship to customers in more than 40 countries. Every product is tested by our team before it reaches the shop.</p>
      <div className="mt-8 grid gap-4 sm:grid-cols-3 text-center">
        {[["40+", "Countries"], ["120k", "Happy customers"], ["4.8★", "Average rating"]].map(([n, l]) => (
          <div key={l} className="rounded-2xl bg-emerald-50 p-6"><p className="text-3xl font-bold text-emerald-700">{n}</p><p className="text-sm text-slate-600">{l}</p></div>
        ))}
      </div>
      <p className="mt-8 text-sm text-slate-500">This is a fictional store used to test consent management software.</p>
    </div>
  );
}
