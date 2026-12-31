"use client"
import {categoryLabel} from "../categories"
import {useState} from "react"
import {Resource,Pager,type Pagination} from "../data"
import {Button} from "../ui/button"

export function Records<T,K extends string>({name,filters,children}:{
  name:K,filters:Record<string,string[]>,children:(item:T,reload:()=>void)=>React.ReactNode
}){
  const [query,set]=useState("")
  const [page,go]=useState(1)
  return <div className="space-y-4">
    <form className="fields sm:grid-cols-2 items-end" onSubmit={event=>{
      event.preventDefault()
      const params=new URLSearchParams()
      new FormData(event.currentTarget).forEach((value,key)=>{if(value)params.set(key,String(value))})
      set(params.toString())
      go(1)
    }}>
      <label>Search<input name="search" type="search" placeholder={"Search "+name}/></label>
      {Object.entries(filters).map(([key,values])=><label className="capitalize" key={key}>{key}
        {values.length?<select name={key}><option value="">All</option>
          {values.map(value=><option key={value} value={value}>{key==="category"?categoryLabel(value):value}</option>)}
        </select>:<input name={key}/>}
      </label>)}
      <Button>Apply filters</Button>
    </form>
    <Resource<Record<K,T[]>&{pagination:Pagination}> path={"admin/"+name+"?page="+page+"&"+query}>
      {(data,reload)=><>
        {!data[name].length&&<p className="panel">No matching {name}.</p>}
        {data[name].map(item=>children(item,reload))}
        <Pager info={data.pagination} go={go}/>
      </>}
    </Resource>
  </div>
}
