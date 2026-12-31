import {Browse} from "@/components/browse"

export default async function Services({searchParams}:{searchParams:Promise<Record<string,string|string[]|undefined>>}){
  const params=await searchParams
  const query=new URLSearchParams()
  for(const key of ["search","location","category","sort","minPrice","maxPrice","page"]){
    const value=params[key]
    if(typeof value==="string" && value)query.set(key,value)
  }
  return <Browse key={query.toString()} query={query.toString()}/>
}
