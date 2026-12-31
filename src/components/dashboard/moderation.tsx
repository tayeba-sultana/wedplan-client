"use client"
import Link from "next/link"
import {Records} from "./records"
import {categories} from "../categories"
import {Button} from "../ui/button"
import {request,useSave} from "../data"
import {type Service,price} from "../catalog"

export function Moderation(){
  const {busy,save}=useSave()
  return <Records<Service,"services"> name="services" filters={{status:["pending","approved","rejected"],category:Object.keys(categories)}}>
    {(s,reload)=>{
      const path="admin/services/"+s.id
      return <article key={s.id} className="panel">
        <p className="eyebrow">{s.status} · {s.isActive?"Active":"Inactive"}</p>
        <Link href={"/services/"+s.id} className="font-serif text-2xl underline">{s.name}</Link>
        <p>{s.vendor?.businessName||s.vendor?.name} · {price(s.price)} · {s.location}</p>
        <div className="actions">
          {["approved","rejected"].filter(status=>s.status!==status).map(status=>
            <Button key={status} disabled={busy} variant={status==="approved"?"default":"secondary"} onClick={()=>
              save(()=>request(path+"/status","PATCH",{status}),"Service "+status,reload)
            }>{status==="approved"?"Approve":"Reject"}</Button>)}
          <Button variant="outline" disabled={busy} onClick={()=>{
            if(confirm("Permanently delete "+s.name+"?"))save(()=>request(path,"DELETE"),"Listing deleted",reload)
          }}>Delete</Button>
        </div>
        {s.status==="pending"&&<p className="text-sm">The vendor can activate this listing after approval.</p>}
      </article>
    }}
  </Records>
}
