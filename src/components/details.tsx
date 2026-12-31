"use client"
import {PremiumBadge} from "./premium-badge"
import {categoryLabel} from "./categories"
import {BookingForm} from "./booking-form"
import Image from "next/image"
import Link from "next/link"
import {Resource} from "./data"
import {type Service,price} from "./catalog"

export function Details({id,customer}:{id:string,customer:boolean}){
  return <main className="wrap py-10">
    <Link href="/services" className="text-rose-800">← All services</Link>
    <Resource<{service:Service}> path={"services/"+encodeURIComponent(id)}>
      {({service:s})=><div className="grid grid-cols-1 gap-8 mt-6 lg:grid-cols-2">
        <div className="space-y-4">{s.images.map((src,i)=>
          <Image key={i} unoptimized src={src} alt={s.name+" "+(i+1)} width={900} height={600} className="w-full rounded-2xl"/>)}</div>
        <article className="space-y-5 min-w-0 break-words">
          <p className="eyebrow">{categoryLabel(s.category)} {s.vendor?.subscriptionPlan==="premium" && <PremiumBadge/>} · {s.location}</p>
          <h1 className="heading">{s.name}</h1>
          <p className="text-xl text-rose-800">{price(s)} · {s.vendor?.businessName||s.vendor?.name}</p>
          <p className="whitespace-pre-wrap leading-7">{s.description}</p>
          {customer&&s.status==="approved"&&s.isActive&&<BookingForm id={s.id}/>}
          {!customer&&<p>Bookings are available to customers.</p>}
        </article>
      </div>}
    </Resource>
  </main>
}
