"use client"
import {PremiumBadge} from "./premium-badge"
import {categoryLabel} from "./categories"
import {Reveal} from "./reveal"
import Link from "next/link"
import Image from "next/image"
import {Resource,type Pagination} from "./data"

export type Service={
  id:string,name:string,category:string,price:number,currency?:string,location:string,images:string[],
  description:string,shortDescription?:string,status:string,isActive:boolean,
  vendor?:{name:string,businessName:string,subscriptionPlan?:string}|null
}
export type Catalog={services:Omit<Service,"description">[],pagination:Pagination}
const taka = new Intl.NumberFormat("en-BD", {maximumFractionDigits:2})
export const price = ({price, currency}: {price:number,currency?:string}) =>
  currency === "BDT" ? "৳"+taka.format(price) : "BDT quote on request"

export function Cards({services,featured=false}:Pick<Catalog,"services">&{featured?:boolean}){
  if(!services.length)return <p className="panel">No services found. Try another category or location.</p>
  const cards = <>
    {services.map(s=><Link key={s.id} href={"/services/"+s.id} className="group overflow-hidden rounded-2xl bg-white shadow-sm">
      <div className="relative aspect-[4/3] overflow-hidden bg-blush">
        <Image unoptimized fill src={s.images[0]} alt={s.name}
          style={s.images[0]==="/weddings/photography.webp"?{objectPosition:"70% center"}:undefined}
          className="object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-105"/>
      </div>
      <div className="p-5 wrap-anywhere">
        <p className="eyebrow">{categoryLabel(s.category)} {s.vendor?.subscriptionPlan==="premium" && <PremiumBadge/>}</p>
        <h3 className="font-serif text-xl">{s.name}</h3>
        <p className="mt-1 mb-3 text-sm text-stone-600">{s.vendor?.businessName || s.vendor?.name || "Vendor unavailable"}</p>
        <div className="flex flex-wrap justify-between gap-2 text-sm"><span>{s.location}</span><strong className="text-rose-800">{price(s)}</strong></div>
        <span className="mt-4 inline-block text-sm font-semibold text-rose-800 group-hover:underline">View Details <span aria-hidden="true">→</span></span>
      </div>
    </Link>)}
  </>
  const grid="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
  return featured ? <Reveal group className={grid}>{cards}</Reveal> : <div className={grid}>{cards}</div>
}

export function Featured(){
  return <section id="services" className="bg-sage-100 py-16"><div className="wrap">
    <p className="eyebrow">Fresh inspiration</p>
    <h2 className="heading">Featured services</h2>
    <Resource<Catalog> path="services?limit=6">{data=><Cards featured services={data.services}/>}</Resource>
    <Link href="/services" className="block text-center text-rose-800 mt-8 underline underline-offset-4">Browse all services</Link>
  </div></section>
}
