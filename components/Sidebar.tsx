"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

const items = [
  { href: "/dashboard", label: "Overview", icon: "🏠" },
  { href: "/dashboard/website", label: "Website", icon: "🌐" },
  { href: "/dashboard/tools", label: "Testing Tools", icon: "🧰" },
  { href: "/dashboard/sessions", label: "Sessions", icon: "🧪" },
  { href: "/dashboard/activity", label: "Activity", icon: "📜" },
];

export default function Sidebar({ name, email }: { name: string; email: string }) {
  const path = usePathname();
  const router = useRouter();
  async function logout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/login");
    router.refresh();
  }
  return (
    <aside className="flex flex-col gap-3 border-b border-slate-200 bg-white p-3 md:sticky md:top-0 md:h-screen md:w-60 md:shrink-0 md:border-b-0 md:border-r md:p-4">
      <div className="flex items-center justify-between">
        <div className="px-2 text-lg font-bold">🧪 ConsentTestLab</div>
        <button onClick={logout} className="btn-secondary md:hidden">Logout</button>
      </div>
      <nav className="flex gap-1 overflow-x-auto md:flex-col">
        {items.map((i) => {
          const active = i.href === "/dashboard" ? path === i.href : path.startsWith(i.href);
          return (
            <Link key={i.href} href={i.href}
              className={`flex items-center gap-2 whitespace-nowrap rounded-lg px-3 py-2 text-sm font-medium ${active ? "bg-indigo-50 text-indigo-700" : "text-slate-600 hover:bg-slate-100"}`}>
              <span>{i.icon}</span>{i.label}
            </Link>
          );
        })}
      </nav>
      <div className="mt-auto hidden border-t border-slate-200 pt-3 md:block">
        <p className="truncate px-2 text-sm font-medium">{name}</p>
        <p className="truncate px-2 text-xs text-slate-500">{email}</p>
        <button onClick={logout} className="btn-secondary mt-3 w-full">Logout</button>
      </div>
    </aside>
  );
}
