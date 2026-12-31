"use client"
import {Button} from "../ui/button"
import {Resource,request,useSave} from "../data"
import {price} from "../catalog"

type Booking={
  id:string,status:string,eventDate:string,eventLocation:string,message?:string,
  customer?:{name:string,email:string}|null,vendor?:{businessName:string,name:string}|null,
  service?:{name:string,price:number,currency?:string}|null
}

export function Bookings({vendor=false}:{vendor?:boolean}){
  const {busy,save}=useSave()
  const path=(vendor?"vendor":"customer")+"/bookings"
  return <Resource<{bookings:Booking[]}> path={path}>{({bookings},reload)=>
    <div className="space-y-4">
      {!bookings.length&&<p className="panel">No booking requests yet.</p>}
      {bookings.map(b=><article key={b.id} className="panel">
        <p className="eyebrow">{b.status}</p>
        <h2 className="font-serif text-2xl">{b.service?b.service.name+" · "+price(b.service):"Service unavailable"}</h2>
        <p>{b.eventDate.slice(0,10)} · {b.eventLocation}</p>
        <p>{vendor?[b.customer?.name,b.customer?.email].filter(Boolean).join(" · ")||"Customer unavailable":b.vendor?.businessName||b.vendor?.name}</p>
        <p>{b.message}</p>
        {b.status==="pending"&&<div className="actions">
          {!vendor&&<Button disabled={busy} variant="outline" onClick={()=>{
            if(confirm("Cancel this booking request?"))save(()=>request(path+"/"+b.id+"/cancel","PATCH"),"Booking cancelled",reload)
          }}>Cancel request</Button>}
          {vendor&&(["accepted","rejected"] as const).map(status=>
            <Button key={status} disabled={busy} variant={status==="accepted"?"default":"outline"} onClick={()=>{
              if(confirm(status==="accepted"?"Accept this booking?":"Reject this booking?"))
                save(()=>request(path+"/"+b.id+"/status","PATCH",{status}),"Booking "+status,reload)
            }}>{status==="accepted"?"Accept":"Reject"}</Button>)}
        </div>}
      </article>)}
    </div>
  }</Resource>
}
