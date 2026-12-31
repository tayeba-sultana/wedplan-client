import { requireRole } from "@/lib/server/session";
import { DashboardShell } from "@/components/dashboard/shell";
import { CalendarHeart, Heart, Search } from "lucide-react";

export default async function CustomerDashboardPage() {
  const user = await requireRole("customer");

  return (
    <DashboardShell
      title={`Welcome, ${user.name.split(" ")[0] || "there"}`}
      subtitle="Your planning space is ready. Discover vendors and keep your celebration on track."
      roleLabel="Customer"
      nav={[
        { href: "/dashboard/customer", label: "Overview", icon: "dashboard" },
        { href: "/dashboard/customer", label: "My bookings", icon: "bookings" },
        { href: "/profile", label: "Profile", icon: "profile" },
      ]}
    >
      <div className="grid gap-4 sm:grid-cols-3">
        {[
          { label: "Saved vendors", value: "0", icon: Heart, note: "Favorites you love" },
          { label: "Bookings", value: "0", icon: CalendarHeart, note: "Planned so far" },
          { label: "Discover", value: "Explore", icon: Search, note: "Find your perfect match" },
        ].map((card) => (
          <div key={card.label} className="rounded-2xl border border-rose-100/80 bg-white/80 p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <p className="text-sm text-stone-500">{card.label}</p>
              <card.icon className="h-4 w-4 text-rose-700" />
            </div>
            <p className="mt-3 font-serif text-2xl font-semibold text-stone-800">{card.value}</p>
            <p className="mt-1 text-xs text-stone-500">{card.note}</p>
          </div>
        ))}
      </div>

      <div className="mt-6 rounded-2xl border border-rose-100/80 bg-white/80 p-6 shadow-sm">
        <h2 className="font-serif text-xl text-stone-800">Getting started</h2>
        <p className="mt-2 text-sm leading-6 text-stone-600">
          Your customer dashboard is active and protected by role-based access. Booking and vendor discovery features
          will appear here as the marketplace grows. For now, your account, session, and role are securely configured.
        </p>
        <div className="mt-4 rounded-xl bg-blush/50 p-4 text-sm text-stone-700">
          <p><span className="font-medium">Signed in as:</span> {user.email}</p>
          <p className="mt-1"><span className="font-medium">Plan:</span> {user.subscriptionPlan}</p>
        </div>
      </div>
    </DashboardShell>
  );
}
