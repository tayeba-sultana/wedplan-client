"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2, Building2, HeartHandshake } from "lucide-react";
import { toast } from "sonner";
import { authClient, useSession } from "@/lib/auth-client";
import { getDashboardPath } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

type Role = "customer" | "vendor";

export default function SelectRolePage() {
  const router = useRouter();
  const { data: session, isPending } = useSession();
  const [role, setRole] = useState<Role>(() => {
    if (typeof window === "undefined") return "customer";
    const pendingRole = sessionStorage.getItem("wedplan_pending_role");
    return pendingRole === "vendor" ? "vendor" : "customer";
  });
  const [businessName, setBusinessName] = useState(() => {
    if (typeof window === "undefined") return "";
    return sessionStorage.getItem("wedplan_pending_business") || "";
  });
  const [loading, setLoading] = useState(false);
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    async function check() {
      if (isPending) return;
      if (!session?.user) {
        router.replace("/sign-in?callbackUrl=/select-role");
        return;
      }
      try {
        const res = await fetch("/api/me", { cache: "no-store" });
        if (res.ok) {
          const data = (await res.json()) as { user?: { roleSelected?: boolean; role?: string } };
          if (data.user?.roleSelected) {
            sessionStorage.removeItem("wedplan_pending_role");
            sessionStorage.removeItem("wedplan_pending_business");
            router.replace(getDashboardPath(data.user.role));
            return;
          }
        }
      } finally {
        setChecking(false);
      }
    }
    check();
  }, [isPending, session, router]);

  async function submit() {
    if (role === "vendor" && !businessName.trim()) {
      toast.error("Business name is required for vendor accounts.");
      return;
    }
    setLoading(true);
    try {
      const res = await fetch("/api/auth/select-role", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ role, businessName: businessName.trim() }),
      });
      const data = (await res.json().catch(() => ({}))) as { error?: string; role?: string };
      if (!res.ok) {
        if (res.status === 409 && data.role) {
          sessionStorage.removeItem("wedplan_pending_role");
          sessionStorage.removeItem("wedplan_pending_business");
          router.replace(getDashboardPath(data.role));
          return;
        }
        toast.error(data.error || "Could not save your role. Please try again.");
        return;
      }
      sessionStorage.removeItem("wedplan_pending_role");
      sessionStorage.removeItem("wedplan_pending_business");
      // Refresh session cookie/JWT claims context
      await authClient.getSession();
      toast.success("Your account is all set.");
      router.replace(getDashboardPath(role));
      router.refresh();
    } catch {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  if (isPending || checking) {
    return (
      <main className="wedplan-hero-bg flex flex-1 items-center justify-center px-4 py-16">
        <div className="flex items-center gap-3 text-stone-600">
          <Loader2 className="h-5 w-5 animate-spin text-rose-700" />
          <span>Preparing your account...</span>
        </div>
      </main>
    );
  }

  return (
    <main className="wedplan-hero-bg flex flex-1 items-center justify-center px-4 py-10 sm:py-16">
      <div className="w-full max-w-lg">
        <Card className="border-rose-100/80 shadow-md">
          <CardHeader className="space-y-2 text-center">
            <p className="mx-auto inline-flex items-center rounded-full bg-rose-50 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-rose-700">
              One last step
            </p>
            <CardTitle className="text-3xl">How will you use WedPlan?</CardTitle>
            <CardDescription className="text-stone-500">
              Choose your account type. This helps us personalize your experience and can only be set once.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-5">
            <div className="grid gap-3 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => setRole("customer")}
                className={`rounded-2xl border p-5 text-left transition ${
                  role === "customer" ? "border-rose-300 bg-rose-50 ring-2 ring-rose-200" : "border-rose-100 bg-white/70 hover:border-rose-200"
                }`}
              >
                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-white text-rose-700 ring-1 ring-rose-100">
                  <HeartHandshake className="h-5 w-5" />
                </div>
                <p className="font-medium text-stone-800">I&apos;m planning a wedding</p>
                <p className="mt-1 text-sm text-stone-500">Browse vendors, save favorites, and manage bookings.</p>
              </button>
              <button
                type="button"
                onClick={() => setRole("vendor")}
                className={`rounded-2xl border p-5 text-left transition ${
                  role === "vendor" ? "border-rose-300 bg-rose-50 ring-2 ring-rose-200" : "border-rose-100 bg-white/70 hover:border-rose-200"
                }`}
              >
                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-white text-rose-700 ring-1 ring-rose-100">
                  <Building2 className="h-5 w-5" />
                </div>
                <p className="font-medium text-stone-800">I&apos;m a wedding vendor</p>
                <p className="mt-1 text-sm text-stone-500">Showcase services and connect with couples.</p>
              </button>
            </div>

            {role === "vendor" && (
              <div className="space-y-1.5">
                <Label htmlFor="businessName">Business name</Label>
                <Input
                  id="businessName"
                  value={businessName}
                  onChange={(e) => setBusinessName(e.target.value)}
                  placeholder="Your business or brand name"
                />
                <p className="text-[11px] text-stone-500">This will be shown on your vendor profile.</p>
              </div>
            )}

            <Button onClick={submit} className="w-full" size="lg" disabled={loading}>
              {loading ? <><Loader2 className="h-4 w-4 animate-spin" /> Saving...</> : "Continue to my dashboard"}
            </Button>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
