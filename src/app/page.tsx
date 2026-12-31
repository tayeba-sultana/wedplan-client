import {Featured} from "@/components/catalog"
import {Categories} from "@/components/categories"
import Link from "next/link"
import {ArrowRight} from "lucide-react"
import {Button} from "@/components/ui/button"
import {Reveal} from "@/components/reveal"

export default function Home(){
  return <main>
    <section className="relative isolate overflow-hidden bg-[#463631] text-white">
      <div className="absolute inset-0 -z-10 bg-cover bg-center" style={{backgroundImage:"linear-gradient(90deg,#231518cc,#301b2040),url(https://images.unsplash.com/photo-1670529776180-60e4132ab90c?w=2000&q=82&auto=format&fit=crop)"}}/>
      <div className="wrap py-24 sm:py-36">
        <div id="intro" className="max-w-xl">
          <p className="uppercase tracking-[.28em] text-xs">Wedding services · WedPlan</p>
          <h1 className="font-serif text-5xl sm:text-7xl leading-[1.1] my-6">Your wedding,<br/><i className="text-blush">your way.</i></h1>
          <p className="max-w-sm mb-8 text-lg">Find the people who’ll bring your celebration to life, from the first look to the last dance.</p>
          <Button asChild size="lg" className="bg-ivory text-rose-900 hover:bg-blush"><Link href="/services">Explore services <ArrowRight size={18}/></Link></Button>
        </div>
      </div>
      <Reveal/>
    </section>
    <Categories/>
    <Featured/>
    <section className="wrap py-16 grid md:grid-cols-2 gap-10">
      <div className="rounded-t-full min-h-80 bg-cover bg-center" style={{backgroundImage:"url(https://images.unsplash.com/photo-1624242527444-522b6acf6813?w=900&q=82&auto=format&fit=crop)"}}/>
      <div className="self-center">
        <h2 className="heading">Why choose WedPlan?</h2>
        <p className="leading-7">Compare reviewed listings by location and price. Keep your requests together and see which vendors have confirmed your date.</p>
        <h2 id="how-it-works" className="heading mt-10">How WedPlan works</h2>
        {["Explore services near your venue.","Sign in and share your date and plans.","Track replies in My bookings."].map((step,i)=>
          <p key={step} className="border-t border-rose-200 py-4"><span className="font-serif text-rose-800 mr-4">0{i+1}</span>{step}</p>)}
      </div>
    </section>
  </main>
}
