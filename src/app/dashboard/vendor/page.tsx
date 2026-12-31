import { requireRole } from "@/lib/server/session";
import { DashboardShell } from "@/components/dashboard/shell";
import { CalendarHeart, Package, Star } from "lucide-react";

export default async function VendorDashboardPage() {
  const user = await requireRole("vendor");

  return (
    <DashboardShell
      title={user.businessName || "Your vendor space"}
      subtitle="Manage your services and connect with couples planning their special day."
      roleLabel="Vendor"
      nav={[
        { href: "/dashboard/vendor", label: "Overview", icon: "dashboard" },
        { href: "/dashboard/vendor", label: "My services", icon: "vendor" },
        { href: "/profile", label: "Profile", icon: "profile" },
      ]}
    >
      <div className="grid gap-4 sm:grid-cols-3">
        {[
          { label: "Services", value: "0", icon: Package, note: "Listed offerings" },
          { label: "Bookings", value: "0", icon: CalendarHeart, note: "Incoming requests" },
          { label: "Rating", value: "—", icon: Star, note: "Customer feedback" },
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
        <h2 className="font-serif text-xl text-stone-800">Vendor account ready</h2>
        <p className="mt-2 text-sm leading-6 text-stone-600">
          Your vendor dashboard is active and protected by role-based access. Service creation and booking management
          will appear here in the next feature phase. Your account is securely configured.
        </p>
        <div className="mt-4 rounded-xl bg-sage-100/70 p-4 text-sm text-stone-700">
          <p><span className="font-medium">Business:</span> {user.businessName || "Not set"}</p>
          <p className="mt-1"><span className="font-medium">Account:</span> {user.email}</p>
          <p className="mt-1"><span className="font-medium">Plan:</span> {user.subscriptionPlan}</p>
        </div>
      </div>
    </DashboardShell>
  );
}
