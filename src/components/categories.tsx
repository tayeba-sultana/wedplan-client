"use client"
import {Reveal} from "./reveal"
import Link from "next/link"
import {Camera,Shirt,Flower2,Brush,Utensils,Castle} from "lucide-react"
import {Resource} from "./data"

export function categoryLabel(value:string){
  return value.split("-").map(word=>word.charAt(0).toUpperCase()+word.slice(1)).join(" ")
}

export const categories={photography:Camera,makeup:Brush,venue:Castle,decor:Flower2,catering:Utensils,"wedding-fashion":Shirt}

export function Categories(){
  return <section id="categories" className="wrap py-14 text-center">
    <p className="eyebrow">Start exploring</p><h2 className="heading">Browse by category</h2>
    <Resource<{categories:{category:keyof typeof categories,count:number}[]}> path="services/categories">
      {data=><Reveal group className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        {data.categories.map(({category,count})=>{
          const Icon=categories[category]??Flower2
          return <Link key={category} href={"/services?category="+category} className="panel px-2 sm:px-4 motion-safe:transition motion-safe:hover:-translate-y-1 hover:bg-rose-50">
            <Icon className="mx-auto text-rose-800" strokeWidth={1.4}/>
            <div className="capitalize font-serif text-base sm:text-lg">{categoryLabel(category)}</div>
            <span className="text-sm text-stone-600">{count} {count===1?"service":"services"}</span>
          </Link>
        })}
      </Reveal>}
    </Resource>
  </section>
}
