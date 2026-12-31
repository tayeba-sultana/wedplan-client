"use client"
import {Records} from "./records"
import {Button} from "../ui/button"
import {request,useSave} from "../data"

type User={id:string,name:string,email:string,isBlocked:boolean,role:string}
export function Users(){
  const {busy,save}=useSave()
  return <Records<User,"users"> name="users" filters={{role:["customer","vendor","admin"],status:["blocked","active"]}}>
    {(u,reload)=>{
      const action=u.isBlocked?"Unblock":"Block"
      return <article key={u.id} className="panel">
        <p className="eyebrow">{u.role} · {u.isBlocked?"Blocked":"Active"}</p>
        <h2 className="font-serif text-xl">{u.name}</h2><p>{u.email}</p>
        <Button disabled={busy} variant="outline" onClick={()=>{
          if(confirm(action+" "+u.email+"?"))save(()=>request("admin/users/"+u.id+"/status","PATCH",{isBlocked:!u.isBlocked}),"Account updated",reload)
        }}>{action}</Button>
      </article>
    }}
  </Records>
}
