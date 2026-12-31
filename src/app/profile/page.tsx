import {ProfileForm} from "@/components/profile-form"
import { requireUser } from "@/lib/server/session";
import { DashboardShell } from "@/components/dashboard/shell";

export default async function ProfilePage() {
  const user = await requireUser();
  const roleLabel = user.role === "admin" ? "Admin" : user.role === "vendor" ? "Vendor" : "Customer";

  return (
    <DashboardShell
      title="Your profile"
      subtitle="Your account details. Role and subscription are managed securely by the system."
      roleLabel={roleLabel}
      nav={[
        { href: user.role === "admin" ? "/dashboard/admin" : user.role === "vendor" ? "/dashboard/vendor" : "/dashboard/customer", label: "Overview", icon: "dashboard" },
        { href: "/profile", label: "Profile", icon: "profile" },
      ]}
    >
      <div className="rounded-2xl border border-rose-100/80 bg-white/80 p-6 shadow-sm">
        <dl className="grid gap-4 sm:grid-cols-2">
          {[
            { label: "Name", value: user.name },
            { label: "Email", value: user.email },
            { label: "Role", value: user.role },
            { label: "Business name", value: user.businessName || "â€”" },
            { label: "Subscription", value: user.subscriptionPlan },
            { label: "Account status", value: user.isBlocked ? "Blocked" : "Active" },
          ].map((item) => (
            <div key={item.label} className="rounded-xl bg-ivory/70 p-4">
              <dt className="text-xs font-medium uppercase tracking-wide text-stone-500">{item.label}</dt>
              <dd className="mt-1 text-sm text-stone-800 break-words">{item.value}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-5 text-xs text-stone-500">
          Role, blocked status, and subscription fields are server-owned and cannot be changed from public endpoints.
        </p>
      </div>
    <ProfileForm profile={user} vendor={user.role==="vendor"}/></DashboardShell>
  );
}

