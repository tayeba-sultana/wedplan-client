"use client"
import Link from "next/link"
import {Camera,Music,Flower2,Brush,Utensils,Castle} from "lucide-react"
import {Resource} from "./data"

export const categories={photography:Camera,makeup:Brush,venue:Castle,decor:Flower2,catering:Utensils,music:Music}

export function Categories(){
  return <section id="categories" className="wrap py-14 text-center">
    <p className="eyebrow">Start exploring</p><h2 className="heading">Browse by category</h2>
    <Resource<{categories:{category:keyof typeof categories,count:number}[]}> path="services/categories">
      {data=><div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        {data.categories.map(({category,count})=>{
          const Icon=categories[category]??Flower2
          return <Link key={category} href={"/services?category="+category} className="panel transition hover:-translate-y-1 hover:bg-rose-50">
            <Icon className="mx-auto text-rose-800" strokeWidth={1.4}/>
            <div className="capitalize font-serif text-lg">{category}</div>
            <span className="text-sm text-stone-600">{count} {count===1?"service":"services"}</span>
          </Link>
        })}
      </div>}
    </Resource>
  </section>
}
