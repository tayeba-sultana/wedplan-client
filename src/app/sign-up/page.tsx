"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Eye, EyeOff, Loader2, Mail, Lock, User, Building2, Image as ImageIcon } from "lucide-react";
import { toast } from "sonner";
import { ImagePicker, useImageUpload } from "@/components/image-picker";
import { request } from "@/components/data";
import { authClient } from "@/lib/auth-client";
import { validatePassword, getDashboardPath } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

type Role = "customer" | "vendor";

function GoogleIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
      <path fill="#EA4335" d="M12 10.2v3.9h5.4c-.2 1.2-.9 2.2-2 2.9l3.2 2.5c1.9-1.7 3-4.2 3-7.2 0-.7-.1-1.4-.2-2.1H12z" />
      <path fill="#34A853" d="M12 22c2.7 0 5-0.9 6.6-2.5l-3.2-2.5c-.9.6-2 .9-3.4.9-2.6 0-4.8-1.8-5.6-4.2H3.1v2.6C4.8 19.7 8.1 22 12 22z" />
      <path fill="#4A90E2" d="M6.4 13.7c-.2-.6-.3-1.2-.3-1.7s.1-1.2.3-1.7V7.7H3.1A10 10 0 0 0 2 12c0 1.6.4 3.1 1.1 4.3l3.3-2.6z" />
      <path fill="#FBBC05" d="M12 5.9c1.5 0 2.8.5 3.8 1.5l2.9-2.9C16.9 2.9 14.7 2 12 2 8.1 2 4.8 4.3 3.1 7.7l3.3 2.6c.8-2.4 3-4.4 5.6-4.4z" />
    </svg>
  );
}

function SignUpForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialRole = searchParams.get("role") === "vendor" ? "vendor" : "customer";

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [image, setImage] = useState("");
  const [photo, setPhoto] = useState<File>();
  const { upload, uploading } = useImageUpload();
  const [role, setRole] = useState<Role>(initialRole);
  const [businessName, setBusinessName] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  function validate() {
    const next: Record<string, string> = {};
    if (!name.trim()) next.name = "Full name is required.";
    if (!email.trim()) next.email = "Email is required.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) next.email = "Enter a valid email address.";
    const pwErr = validatePassword(password);
    if (pwErr) next.password = pwErr;
    if (role === "vendor" && !businessName.trim()) next.businessName = "Business name is required for vendors.";
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    try {
      const { data: account, error } = await authClient.signUp.email({
        name: name.trim(),
        email: email.trim().toLowerCase(),
        password,
        image: image.trim() || undefined,
        callbackURL: "/select-role",
      });
      if (error) {
        toast.error(error.message || "Could not create your account.");
        return;
      }

      // Secure one-time role selection on the server (atomic).
      const roleRes = await fetch("/api/auth/select-role", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ role, businessName: businessName.trim() }),
      });
      const roleData = (await roleRes.json().catch(() => ({}))) as { error?: string };
      if (!roleRes.ok && roleRes.status !== 409) {
        toast.error(roleData.error || "Account created, but role selection failed. Please continue.");
        router.push("/select-role");
        router.refresh();
        return;
      }

      if (photo) {
        try {
          const { data: session } = await authClient.getSession();
          if (!account?.user.id || session?.user.id !== account.user.id) {
            throw Error("Sign in to add your photo.");
          }
          const url = await upload(photo);
          await request("profile", "PATCH", { image: url });
          toast.success("Profile photo saved.");
        } catch (error) {
          const message = error instanceof Error ? error.message : "Photo upload failed.";
          toast.error(message + " Your account is ready. Retry in Profile Settings.");
        }
      }

      toast.success("Welcome to WedPlan! Your account is ready.");
      router.push(getDashboardPath(role));
      router.refresh();
    } catch {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  async function handleGoogle() {
    setGoogleLoading(true);
    try {
      // Store intended role for the post-OAuth role selection step.
      sessionStorage.setItem("wedplan_pending_role", role);
      if (role === "vendor" && businessName.trim()) {
        sessionStorage.setItem("wedplan_pending_business", businessName.trim());
      } else {
        sessionStorage.removeItem("wedplan_pending_business");
      }
      await authClient.signIn.social({
        provider: "google",
        callbackURL: "/select-role",
        errorCallbackURL: "/sign-up?error=google",
      });
    } catch {
      toast.error("Google sign-in could not be started. Check configuration.");
      setGoogleLoading(false);
    }
  }

  return (
    <Card className="border-rose-100/80 shadow-md">
      <CardHeader className="space-y-2 text-center">
        <p className="mx-auto inline-flex items-center rounded-full bg-rose-50 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-rose-700">
          Begin your story
        </p>
        <CardTitle className="text-3xl">Create your account</CardTitle>
        <CardDescription className="text-stone-500">
          Join WedPlan to plan with ease or grow your wedding business.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={onSubmit} className="space-y-4" noValidate>
          <div className="space-y-2">
            <Label>I am joining as</Label>
            <div className="grid grid-cols-2 gap-3">
              {(["customer", "vendor"] as const).map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => setRole(r)}
                  className={`rounded-xl border px-4 py-3 text-left transition ${
                    role === r
                      ? "border-rose-300 bg-rose-50 ring-2 ring-rose-200"
                      : "border-rose-100 bg-white/70 hover:border-rose-200"
                  }`}
                >
                  <p className="text-sm font-medium text-stone-800">
                    {r === "customer" ? "Couple / Customer" : "Vendor"}
                  </p>
                  <p className="mt-0.5 text-xs text-stone-500">
                    {r === "customer" ? "Plan my wedding" : "Offer my services"}
                  </p>
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="name">Full name</Label>
            <div className="input-icon-wrap">
              <User className="input-icon h-4 w-4" />
              <Input id="name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Your full name" autoComplete="name" />
            </div>
            {errors.name && <p className="text-xs text-rose-700">{errors.name}</p>}
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="email">Email address</Label>
            <div className="input-icon-wrap">
              <Mail className="input-icon h-4 w-4" />
              <Input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" autoComplete="email" />
            </div>
            {errors.email && <p className="text-xs text-rose-700">{errors.email}</p>}
          </div>

          {role === "vendor" && (
            <div className="space-y-1.5">
              <Label htmlFor="businessName">Business name</Label>
              <div className="input-icon-wrap">
                <Building2 className="input-icon h-4 w-4" />
                <Input id="businessName" value={businessName} onChange={(e) => setBusinessName(e.target.value)} placeholder="Your business or brand name" />
              </div>
              {errors.businessName && <p className="text-xs text-rose-700">{errors.businessName}</p>}
            </div>
          )}

          <div className="space-y-1.5">
            <p className="text-sm font-medium">Profile photo (optional for email signup)</p>
            <ImagePicker deferred disabled={loading || googleLoading} uploading={uploading}
              onChoose={file => { setPhoto(file); setImage(""); }}
              onClear={() => setPhoto(undefined)} />
            <Label htmlFor="image">Profile image URL <span className="font-normal text-stone-400">(optional)</span></Label>
            <div className="input-icon-wrap">
              <ImageIcon className="input-icon h-4 w-4" />
              <Input disabled={!!photo || loading || googleLoading} id="image" type="url" value={image} onChange={(e) => setImage(e.target.value)} placeholder="https://..." />
            </div>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="password">Password</Label>
            <div className="relative">
              <div className="input-icon-wrap">
                <Lock className="input-icon h-4 w-4" />
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Create a password"
                  autoComplete="new-password"
                  className="pr-10"
                />
              </div>
              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-700"
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
            <p className="text-[11px] text-stone-500">Min. 6 characters, with an uppercase and a lowercase letter.</p>
            {errors.password && <p className="text-xs text-rose-700">{errors.password}</p>}
          </div>

          <Button type="submit" className="w-full" size="lg" disabled={loading || googleLoading}>
            {loading ? <><Loader2 className="h-4 w-4 animate-spin" /> Creating account...</> : "Create account"}
          </Button>
        </form>

        <div className="my-5 flex items-center gap-3">
          <div className="h-px flex-1 bg-rose-100" />
          <span className="text-xs text-stone-400">or continue with</span>
          <div className="h-px flex-1 bg-rose-100" />
        </div>

        <Button type="button" variant="outline" className="w-full" onClick={handleGoogle} disabled={loading || googleLoading}>
          {googleLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : <GoogleIcon />}
          {googleLoading ? "Connecting..." : "Continue with Google"}
        </Button>

        <p className="mt-6 text-center text-sm text-stone-500">
          Already have an account?{" "}
          <Link href="/sign-in" className="font-medium text-rose-800 hover:underline">Sign in</Link>
        </p>
      </CardContent>
    </Card>
  );
}

export default function SignUpPage() {
  return (
    <main className="wedplan-hero-bg flex flex-1 items-center justify-center px-4 py-10 sm:py-16">
      <div className="w-full max-w-md">
        <Suspense fallback={<div className="h-96 animate-pulse rounded-2xl bg-white/60" />}>
          <SignUpForm />
        </Suspense>
      </div>
    </main>
  );
}
