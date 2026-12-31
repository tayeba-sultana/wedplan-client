"use client"
import {Resource} from "../data"

export function Plans(){
  return <Resource<{services:{active:number,activeLimit:number|null}}> path="vendor/overview">
    {({services})=><div className="space-y-4">
      <p>You have {services.active} active services.</p>
      <div className="grid gap-5 sm:grid-cols-2">
        {["Free","Premium"].map((title,i)=>{
          const current=(services.activeLimit===null)===(i===1)
          return <article key={title} className={"panel "+(current?"ring-2 ring-rose-700":"")}>
            <p className="eyebrow">{current?"Current plan":"Plan"}</p>
            <h2 className="font-serif text-3xl">{title}</h2>
            <p>{i?"Unlimited active services while subscribed":"Up to three active services"}</p>
          </article>
        })}
      </div>
      <p>Online upgrades are currently unavailable.</p>
    </div>}
  </Resource>
}
