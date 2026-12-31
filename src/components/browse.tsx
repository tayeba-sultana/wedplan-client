"use client"
import {useRouter} from "next/navigation"
import Link from "next/link"
import {Button} from "./ui/button"
import {Pager,Resource} from "./data"
import {Cards,type Catalog} from "./catalog"
import {categories,categoryLabel} from "./categories"

export function Browse({query}:{query:string}){
  const router=useRouter()
  const params=new URLSearchParams(query)
  return <main className="wrap py-12">
    <p className="eyebrow">The vendor directory</p><h1 className="heading">Browse services</h1>
    <form action="/services" className="fields mb-8 sm:grid-cols-2 lg:grid-cols-4 items-end">
      <label>Search<input name="search" placeholder="Flowers, fashion…" defaultValue={params.get("search")||""}/></label>
      <label>Category<select name="category" defaultValue={params.get("category")||""}>
        <option value="">All categories</option>
        {Object.keys(categories).map(c=><option key={c} value={c}>{categoryLabel(c)}</option>)}
      </select></label>
      <label>Location<input name="location" placeholder="City or area" defaultValue={params.get("location")||""}/></label>
      {(["minPrice","maxPrice"] as const).map(key=>
        <label key={key}>{key==="minPrice"?"Minimum":"Maximum"} (৳ BDT)
          <input type="number" min="0" step="0.01" name={key} defaultValue={params.get(key)||""}/>
        </label>)}
      <label>Sort by<select name="sort" defaultValue={params.get("sort")||""}>
        <option value="">Newest first</option><option value="price_asc">Lowest price (BDT)</option><option value="price_desc">Highest price (BDT)</option>
      </select></label>
      <div className="actions"><Button>Search</Button><Link href="/services">Clear</Link></div>
    </form>
    <Resource<Catalog> path={"services?limit=12&"+query}>{data=><>
      <p className="mb-4 text-sm">{data.pagination.total} results</p>
      <Cards services={data.services}/>
      <Pager info={data.pagination} go={page=>{
        params.set("page",String(page))
        router.push("/services?"+params)
        window.scrollTo(0,0)
      }}/>
    </>}</Resource>
  </main>
}
