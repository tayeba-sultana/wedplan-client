"use client"
import {useEffect,useState} from "react"
import {apiFetch} from "@/lib/api"
import {Button} from "./ui/button"
import {toast} from "sonner"

export async function request<T>(path:string,method="GET",body?:unknown):Promise<T>{
  const result=await apiFetch<{data:T}>("/api/"+path,{
    method,body:body instanceof FormData?body:JSON.stringify(body),cache:"no-store"
  })
  if(!result.ok) throw Error(result.error)
  if(!result.data?.data) throw Error("Unexpected server response.")
  return result.data.data
}

export function Resource<T>({path,children}:{path:string,children:(data:T,reload:()=>void)=>React.ReactNode}){
  const [revision,refresh]=useState(0)
  const key=path+"#"+revision
  const [state,set]=useState<{key:string,data?:T,error?:string}>()
  const reload=()=>refresh(n=>n+1)
  useEffect(()=>{
    let current=true
    request<T>(path).then(data=>{if(current)set({key,data})},err=>{if(current)set({key,error:err.message})})
    return ()=>{current=false}
  },[path,key])
  if(state?.key!==key)return <div role="status" className="panel animate-pulse">Loading…</div>
  if(!state.data)return <div role="alert" className="panel">{state.error} <Button onClick={reload}>Retry</Button></div>
  return children(state.data,reload)
}

export function useSave(){
  const [busy,set]=useState(false)
  async function save(action:()=>Promise<unknown>,message:string,done:()=>void){
    if(busy)return
    set(true)
    try{await action(); toast.success(message); done()}
    catch(e){toast.error(e instanceof Error?e.message:"Please try again.")}
    finally{set(false)}
  }
  return {busy,save}
}

export type Pagination={page:number,totalPages:number,total:number}
export function Pager({info,go}:{info:Pagination,go:(page:number)=>void}){
  return info.totalPages>1||info.page>1?<div className="flex justify-center gap-3 items-center my-6">
    <Button variant="outline" disabled={info.page<=1} onClick={()=>go(info.page-1)}>Previous</Button>
    {info.page} / {info.totalPages}
    <Button disabled={info.page>=info.totalPages} onClick={()=>go(info.page+1)}>Next</Button>
  </div>:null
}
