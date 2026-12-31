"use client"
import {Resource} from "../data"

type Stats=Record<string,number|string|null>
type Summary={
  bookings:Stats,services?:Stats,users?:Stats,transactions?:Stats,
  recentBookings:{id:string,eventDate:string,eventLocation:string,status:string,service?:{name:string}|null}[]
}

export function Overview({role}:{role:string}){
  return <Resource<Summary> path={role+"/overview"}>{data=><div className="space-y-5">
    {(["bookings","services","users","transactions"] as const).map(group=>{
      const counts=data[group]
      return counts&&<section key={group} className="panel">
        <h2 className="font-serif text-2xl capitalize">{group}</h2>
        <dl className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {Object.entries(counts).filter(([key])=>key!=="pendingApproval"||!("pending" in counts)).map(([key,value])=>
            <div key={key} className="bg-sage-100 rounded-xl p-4">
              <dt className="text-sm capitalize">{key.replace(/[A-Z]/g," $&")}</dt>
              <dd className="font-serif text-2xl text-rose-900">{value??"Unlimited"}</dd>
            </div>)}
        </dl>
      </section>
    })}
    <section className="panel"><h2 className="font-serif text-2xl">Recent bookings</h2>
      {!data.recentBookings.length&&<p>No bookings yet.</p>}
      {data.recentBookings.map(b=><p key={b.id} className="border-t border-blush pt-3">
        {b.service?.name||b.eventLocation} · {b.eventDate.slice(0,10)} · {b.status}
      </p>)}
    </section>
  </div>}</Resource>
}
