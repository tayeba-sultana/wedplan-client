import Link from "next/link"
import {requireRole} from "@/lib/server/session"

export default async function PaymentLayout({children}:{children:React.ReactNode}) {
  await requireRole("vendor")
  return <main className="wrap py-16">
    <section className="panel mx-auto max-w-xl">
      <p className="eyebrow">Stripe test mode</p>
      {children}
      <Link className="inline-block py-3 text-rose-800 underline" href="/dashboard/vendor?tab=plans">Back to subscription</Link>
    </section>
  </main>
}
