"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function AuthForm({ mode }: { mode: "login" | "signup" }) {
  const router = useRouter();
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const signup = mode === "signup";
  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement>) => setForm({ ...form, [k]: e.target.value });

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError("");
    const res = await fetch(`/api/auth/${mode}`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) });
    const data = await res.json().catch(() => ({}));
    setBusy(false);
    if (!res.ok) return setError(data.error || "Something went wrong");
    router.push("/dashboard");
    router.refresh();
  }

  return (
    <div className="grid min-h-screen md:grid-cols-2">
      <div className="hidden flex-col justify-between bg-gradient-to-br from-indigo-600 to-violet-600 p-12 text-white md:flex">
        <div className="text-xl font-bold">🧪 ConsentTestLab</div>
        <div>
          <h2 className="text-3xl font-bold leading-tight">Test consent flows on a realistic ecommerce site.</h2>
          <p className="mt-3 max-w-md text-indigo-100">Attach your TruePrivacy script to DemoShop, then inspect cookies, local storage and visitor activity in real time.</p>
        </div>
        <div className="text-sm text-indigo-200">Dummy site for consent management testing</div>
      </div>
      <div className="flex items-center justify-center p-6">
        <form onSubmit={submit} className="w-full max-w-sm space-y-4">
          <div>
            <h1 className="text-2xl font-bold">{signup ? "Create your account" : "Welcome back"}</h1>
            <p className="mt-1 text-sm text-slate-500">{signup ? "Start testing in under a minute." : "Log in to your testing dashboard."}</p>
          </div>
          {signup && (
            <div><label className="label">Name</label><input className="input" required value={form.name} onChange={set("name")} autoComplete="name" /></div>
          )}
          <div><label className="label">Email</label><input className="input" type="email" required value={form.email} onChange={set("email")} autoComplete="email" /></div>
          <div>
            <label className="label">Password</label>
            <input className="input" type="password" required value={form.password} onChange={set("password")} autoComplete={signup ? "new-password" : "current-password"} />
            {signup && <p className="mt-1 text-xs text-slate-500">Min 8 characters with uppercase, lowercase and a number.</p>}
          </div>
          {error && <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600">{error}</p>}
          <button className="btn-primary w-full" disabled={busy}>{busy ? "Please wait…" : signup ? "Sign up" : "Log in"}</button>
          <p className="text-center text-sm text-slate-500">
            {signup ? "Already have an account? " : "New here? "}
            <Link className="font-medium text-indigo-600 hover:underline" href={signup ? "/login" : "/signup"}>{signup ? "Log in" : "Create an account"}</Link>
          </p>
        </form>
      </div>
    </div>
  );
}
