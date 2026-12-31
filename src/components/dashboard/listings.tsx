"use client"
import Link from "next/link"
import {Button} from "../ui/button"
import {type Service,price} from "../catalog"
import {Resource,request,useSave} from "../data"

const path="vendor/services"
export function Listings(){
  const {busy,save}=useSave()
  return <Resource<{services:Service[]}> path={path}>{({services},reload)=>
    <div className="space-y-4">
      {!services.length&&<p className="panel">No services yet. Add your first listing to get started.</p>}
      {services.map(s=><article className="panel" key={s.id}>
        <p className="eyebrow">{s.status} · {s.isActive?"Active":"Inactive"}</p>
        <Link href={"/services/"+s.id} className="font-serif text-2xl hover:underline">{s.name}</Link>
        <p>{s.category} · {s.location} · {price(s.price)}</p>
        <div className="actions">
          {s.status==="approved"&&<Button disabled={busy} onClick={()=>
            save(()=>request(path+"/"+s.id,"PATCH",{isActive:!s.isActive}),"Availability updated",reload)
          }>{s.isActive?"Deactivate":"Activate"}</Button>}
          <Button disabled={busy} variant="outline" onClick={()=>{
            if(confirm("Permanently delete "+s.name+"?"))save(()=>request(path+"/"+s.id,"DELETE"),"Service deleted",reload)
          }}>Delete</Button>
        </div>
      </article>)}
    </div>
  }</Resource>
}
