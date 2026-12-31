import { requireRole } from "@/lib/server/session";
import { DashboardShell } from "@/components/dashboard/shell";
import { Shield, Store, Users } from "lucide-react";

export default async function AdminDashboardPage() {
  const user = await requireRole("admin");

  return (
    <DashboardShell
      title="Administration"
      subtitle="Monitor the platform and keep the WedPlan community safe and trusted."
      roleLabel="Admin"
      nav={[
        { href: "/dashboard/admin", label: "Overview", icon: "dashboard" },
        { href: "/dashboard/admin", label: "Users", icon: "admin" },
        { href: "/profile", label: "Profile", icon: "profile" },
      ]}
    >
      <div className="grid gap-4 sm:grid-cols-3">
        {[
          { label: "Users", value: "—", icon: Users, note: "Registered accounts" },
          { label: "Vendors", value: "—", icon: Store, note: "Active vendors" },
          { label: "Status", value: "Secure", icon: Shield, note: "Role-gated access" },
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
        <h2 className="font-serif text-xl text-stone-800">Admin access confirmed</h2>
        <p className="mt-2 text-sm leading-6 text-stone-600">
          This area is protected by server-side role verification. Admin accounts can only be promoted through the
          secure server-side script (no public endpoint).
        </p>
        <div className="mt-4 rounded-xl bg-rose-50 p-4 text-sm text-stone-700">
          <p><span className="font-medium">Admin:</span> {user.email}</p>
        </div>
      </div>
    </DashboardShell>
  );
}
