import Link from "next/link"

export function Footer(){
  return <footer className="bg-rose-900 text-ivory py-12">
    <div className="wrap grid grid-cols-2 gap-x-5 gap-y-8 text-sm sm:grid-cols-4 lg:grid-cols-[2fr_1fr_1fr_1fr_1fr]">
      <div className="col-span-full lg:col-span-1">
        <Link href="/" className="text-3xl font-serif">WedPlan</Link>
        <p className="my-4 text-blush">Wedding planning for couples and vendors.</p>
        © {new Date().getFullYear()} WedPlan. All rights reserved.
      </div>
      <nav aria-label="Explore" className="grid content-start gap-3">
        <h2 className="font-semibold">Explore</h2>
        <Link href="/services">All services</Link>
        <Link href="/#categories">Categories</Link>
        <Link href="/#how-it-works">How it works</Link>
      </nav>
      <nav aria-label="Account" className="grid content-start gap-3">
        <h2 className="font-semibold">Account</h2>
        <Link href="/dashboard">Dashboard</Link>
        <Link href="/profile">Profile settings</Link>
        <Link href="/sign-up">Join WedPlan</Link>
      </nav>
      <nav aria-label="Contact" className="grid content-start gap-3">
        <h2 className="font-semibold">Contact</h2>
        <a href="https://github.com/tayeba-sultana/wedplan-client/issues">Report an issue on GitHub</a>
      </nav>
      <nav aria-label="Social Links" className="grid content-start gap-3">
        <h2 className="font-semibold">Social Links</h2>
        <a href="https://github.com/tayeba-sultana">GitHub profile</a>
        <a href="https://github.com/tayeba-sultana/wedplan-client">Client repository</a>
        <a href="https://github.com/tayeba-sultana/wedplan-server">Server repository</a>
      </nav>
    </div>
  </footer>
}
