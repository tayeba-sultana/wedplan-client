import {Featured} from "@/components/catalog"
import {Categories} from "@/components/categories"
import Link from "next/link"
import {ArrowRight} from "lucide-react"
import {Button} from "@/components/ui/button"
import {Reveal} from "@/components/reveal"

export default function Home(){
  return <main>
    <section className="relative isolate overflow-hidden bg-[#463631] text-white">
      <div className="absolute inset-0 -z-10 bg-cover bg-center" style={{backgroundImage:"linear-gradient(90deg,#231518cc,#301b2040),url(https://images.unsplash.com/photo-1519741497674-611481863552?w=2000&q=85&auto=format&fit=crop)"}}/>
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
  </main>
}
