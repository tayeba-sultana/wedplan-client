import {requireRole} from "@/lib/server/session"
import {DashboardShell} from "@/components/dashboard/shell"
import {Overview} from "@/components/dashboard/overview"
import {Listings} from "@/components/dashboard/listings"
import {Bookings} from "@/components/dashboard/bookings"
import {Plans} from "@/components/dashboard/plans"

export default async function Page({searchParams}:{searchParams:Promise<{tab?:string}>}){
  const user=await requireRole("vendor")
  const {tab}=await searchParams
  const sections=[
    {key:"overview",label:"Overview",icon:"dashboard",view:<Overview role={user.role}/>},
    {key:"services",label:"My services",icon:"vendor",view:<Listings/>},
    {key:"bookings",label:"Booking requests",icon:"bookings",view:<Bookings vendor/>},
    {key:"plans",label:"Subscription",icon:"vendor",view:<Plans/>},
  ] as const
  const current=sections.find(item=>item.key===tab)??sections[0]
  return <DashboardShell title={current.label} subtitle={"Welcome, "+(user.businessName||user.name)} roleLabel={user.subscriptionPlan==="premium"?"Premium vendor":"Vendor"}
    nav={[...sections.map(({key,label,icon})=>({href:"/dashboard/vendor?tab="+key,label,icon,active:key===current.key})),
      {href:"/profile",label:"Profile settings",icon:"profile"}]}>
    {current.view}
  </DashboardShell>
}
