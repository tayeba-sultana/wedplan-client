import Link from "next/link"

export function Footer(){
  return <footer className="bg-rose-900 text-ivory py-12">
    <div className="wrap grid gap-8 sm:grid-cols-[2fr_1fr_1fr] text-sm">
      <div><Link href="/" className="text-3xl font-serif">WedPlan</Link>
        <p className="my-4 text-blush">Wedding planning for couples and vendors.</p>
        <nav aria-label="Contact and social links" className="mb-4 flex flex-wrap gap-4 underline underline-offset-4">
          <a href="https://github.com/tayeba-sultana/wedplan-client/issues">Report an issue</a>
          <a href="https://github.com/tayeba-sultana">Developer on GitHub</a>
        </nav>
        © {new Date().getFullYear()} WedPlan. All rights reserved.
      </div>
      <nav className="grid gap-3"><strong>Explore</strong><Link href="/services">All services</Link><Link href="/#categories">Categories</Link><Link href="/#how-it-works">How it works</Link></nav>
      <nav className="grid gap-3"><strong>Account</strong><Link href="/dashboard">Dashboard</Link><Link href="/profile">Profile settings</Link><Link href="/sign-up">Join WedPlan</Link></nav>
    </div>
  </footer>
}
