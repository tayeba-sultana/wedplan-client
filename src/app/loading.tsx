import {Skeleton} from "@/components/ui/skeleton"

export default function Loading(){
  return <div role="status" className="wrap py-16">
    <p className="eyebrow">Loading WedPlan…</p>
    <Skeleton className="h-56 rounded-2xl"/>
  </div>
}
