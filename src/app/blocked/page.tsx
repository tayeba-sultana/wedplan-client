import Link from "next/link";
import { ShieldX } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function BlockedPage() {
  return (
    <main className="wedplan-hero-bg flex flex-1 items-center justify-center px-4 py-16">
      <div className="max-w-md rounded-2xl border border-rose-100 bg-white/85 p-8 text-center shadow-sm">
        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-rose-50 text-rose-700">
          <ShieldX className="h-6 w-6" />
        </div>
        <h1 className="font-serif text-2xl font-semibold text-stone-800">Account unavailable</h1>
        <p className="mt-3 text-sm leading-6 text-stone-600">
          This account has been blocked. If you believe this is a mistake, please contact support.
        </p>
        <div className="mt-6">
          <Link href="/"><Button variant="outline">Return home</Button></Link>
        </div>
      </div>
    </main>
  );
}
