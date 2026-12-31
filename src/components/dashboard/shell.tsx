import Link from "next/link";
import { CalendarHeart, LayoutDashboard, Store, Shield, UserCircle } from "lucide-react";

type NavItem = { active?: boolean; href: string; label: string; icon: "dashboard" | "bookings" | "vendor" | "admin" | "profile" };

const icons = {
  dashboard: LayoutDashboard,
  bookings: CalendarHeart,
  vendor: Store,
  admin: Shield,
  profile: UserCircle,
};

export function DashboardShell({
  title,
  subtitle,
  roleLabel,
  nav,
  children,
}: {
  title: string;
  subtitle: string;
  roleLabel: string;
  nav: NavItem[];
  children: React.ReactNode;
}) {
  return (
    <main className="flex-1 bg-[#fbf7f2]">
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
        <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-rose-700">{roleLabel} dashboard</p>
            <h1 className="mt-2 font-serif text-3xl font-semibold text-stone-800 sm:text-4xl">{title}</h1>
            <p className="mt-2 wrap-anywhere text-stone-600">{subtitle}</p>
          </div>
        </div>

        <div className="grid gap-6 grid-cols-1 lg:grid-cols-[220px_minmax(0,1fr)]">
          <aside className="min-w-0 lg:sticky lg:top-20 rounded-2xl border border-rose-100/80 bg-white/75 p-4 shadow-sm h-fit">
            <nav className="flex flex-wrap gap-2 lg:flex-col">
              {nav.map((item) => {
                const Icon = icons[item.icon];
                return (
                  <Link
                    aria-current={item.active?"page":undefined} key={item.href}
                    href={item.href}
                    className="aria-[current=page]:bg-blush flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-stone-700 hover:bg-rose-50 hover:text-rose-900 whitespace-nowrap"
                  >
                    <Icon className="h-4 w-4 text-rose-700" />
                    {item.label}
                  </Link>
                );
              })}
            </nav>
          </aside>
          <div className="min-w-0">{children}</div>
        </div>
      </div>
    </main>
  );
}
