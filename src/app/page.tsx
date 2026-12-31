import Link from "next/link";
import { ArrowRight, CalendarHeart, Heart, ShieldCheck, Sparkles, Store } from "lucide-react";
import { Button } from "@/components/ui/button";

const features = [
  {
    icon: Sparkles,
    title: "Curated vendors",
    description: "Discover photographers, venues, planners and more — all in one trusted place.",
  },
  {
    icon: CalendarHeart,
    title: "Effortless planning",
    description: "Browse services, compare offerings, and book with confidence at your own pace.",
  },
  {
    icon: ShieldCheck,
    title: "Secure & personal",
    description: "Your account, bookings and details are protected with secure authentication.",
  },
];

export default function Home() {
  return (
    <main className="flex-1">
      <section className="wedplan-hero-bg relative overflow-hidden">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-20 sm:px-6 md:grid-cols-2 md:items-center md:py-28">
          <div>
            <p className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/70 px-4 py-1.5 text-xs font-medium tracking-wide text-rose-800 ring-1 ring-rose-100">
              <span className="h-1.5 w-1.5 rounded-full bg-rose-400" />
              Your wedding, beautifully planned
            </p>
            <h1 className="font-serif text-4xl font-semibold leading-tight tracking-tight text-stone-800 sm:text-5xl md:text-6xl">
              Where dream
              <span className="block text-rose-800">celebrations begin.</span>
            </h1>
            <p className="mt-6 max-w-lg text-base leading-7 text-stone-600 sm:text-lg">
              WedPlan brings couples and trusted wedding vendors together. Find the perfect people for your
              perfect day — with calm, clarity, and a touch of magic.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/sign-up">
                <Button size="lg" className="w-full sm:w-auto">
                  Start planning <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link href="/sign-in">
                <Button variant="outline" size="lg" className="w-full sm:w-auto">
                  I already have an account
                </Button>
              </Link>
            </div>
            <div className="mt-8 flex items-center gap-6 text-sm text-stone-500">
              <span className="flex items-center gap-2">
                <Store className="h-4 w-4 text-sage-500" /> For couples & vendors
              </span>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-md">
            <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-rose-100/80 to-sage-200/60 blur-1xl" />
            <div className="relative rounded-[2rem] border border-rose-100/80 bg-white/70 p-8 shadow-sm backdrop-blur">
              <div className="mb-6 flex items-center justify-between">
                <span className="font-serif text-lg text-stone-800">Your planning journey</span>
                <span className="rounded-full bg-sage-100 px-3 py-1 text-xs text-stone-700">Simple steps</span>
              </div>
              <ol className="space-y-5">
                {[
                  { n: "01", title: "Create your account", desc: "Join as a couple or a vendor in moments." },
                  { n: "02", title: "Discover & connect", desc: "Explore services tailored to your vision." },
                  { n: "03", title: "Plan with confidence", desc: "Book, manage, and celebrate stress-free." },
                ].map((s) => (
                  <li key={s.n} className="flex gap-4">
                    <span className="font-serif text-sm text-rose-700">{s.n}</span>
                    <div>
                      <p className="font-medium text-stone-800">{s.title}</p>
                      <p className="text-sm text-stone-500">{s.desc}</p>
                    </div>
                  </li>
                ))}
              </ol>
              <div className="mt-8 rounded-xl bg-blush/60 p-4">
                <p className="font-serif text-base text-rose-900">“Every love story deserves a beautiful beginning.”</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="services" className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-rose-700">Why WedPlan</p>
          <h2 className="mt-3 font-serif text-3xl font-semibold text-stone-800 sm:text-4xl">
            Planning made graceful
          </h2>
          <p className="mt-4 text-stone-600">
            Everything you need to bring your celebration to life, thoughtfully in one place.
          </p>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {features.map((f) => (
            <div
              key={f.title}
              className="rounded-2xl border border-rose-100/80 bg-white/70 p-6 shadow-sm"
            >
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-full bg-sage-100 text-rose-800">
                <f.icon className="h-5 w-5" />
              </div>
              <h3 className="font-serif text-xl text-stone-800">{f.title}</h3>
              <p className="mt-2 text-sm leading-6 text-stone-600">{f.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="how-it-works" className="border-y border-rose-100/70 bg-white/40">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-20 sm:px-6 md:grid-cols-2 md:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-rose-700">For vendors</p>
            <h2 className="mt-3 font-serif text-3xl font-semibold text-stone-800 sm:text-4xl">
              Grow your wedding business
            </h2>
            <p className="mt-4 text-stone-600 leading-7">
              Join WedPlan as a vendor to showcase your services, connect with couples, and manage bookings
              from a dedicated dashboard built for your craft.
            </p>
            <div className="mt-6">
              <Link href="/sign-up?role=vendor">
                <Button variant="outline">
                  Join as a vendor <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
            </div>
          </div>
          <div className="rounded-2xl border border-rose-100 bg-blush/40 p-8">
            <ul className="space-y-4 text-sm text-stone-700">
              {[
                "Create a profile that reflects your brand",
                "Reach couples actively planning their day",
                "A dedicated vendor dashboard to manage your work",
                "Secure, role-based access you can trust",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-rose-700" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <footer className="px-4 py-10 text-center text-sm text-stone-500">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 sm:flex-row">
          <div className="flex items-center gap-2">
            <Heart className="h-4 w-4 fill-rose-200 text-rose-700" />
            <span className="font-serif text-stone-700">WedPlan</span>
          </div>
          <p>© {new Date().getFullYear()} WedPlan. Made with care for beautiful celebrations.</p>
        </div>
      </footer>
    </main>
  );
}
