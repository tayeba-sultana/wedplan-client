"use client"
import {categoryLabel} from "../categories"
import {useState} from "react"
import {Editor} from "./editor"
import Link from "next/link"
import {Button} from "../ui/button"
import {type Service,price} from "../catalog"
import {Resource,request,useSave} from "../data"

const path="vendor/services"
export function Listings(){
  const {busy,save}=useSave()
  const [editing,setEditing]=useState<Service|"new"|null>(null)
  return <Resource<{services:Service[]}> path={path}>{({services},reload)=>
    editing?<Editor service={editing==="new"?undefined:editing} close={()=>setEditing(null)} done={()=>{setEditing(null);reload()}}/>:
    <div className="space-y-4">
      <Button onClick={()=>setEditing("new")}>Add service</Button>
      {!services.length&&<p className="panel">No services yet. Add your first listing to get started.</p>}
      {services.map(s=><article className="panel" key={s.id}>
        <p className="eyebrow">{s.status} · {s.isActive?"Active":"Inactive"}</p>
        <Link href={"/services/"+s.id} className="font-serif text-2xl hover:underline">{s.name}</Link>
        <p>{categoryLabel(s.category)} · {s.location} · {price(s.price)}</p>
        <div className="actions">
          <Button disabled={busy} variant="secondary" onClick={()=>{setEditing(s);window.scrollTo(0,0)}}>Edit</Button>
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
