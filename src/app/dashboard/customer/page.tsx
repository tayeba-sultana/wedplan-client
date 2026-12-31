import {requireRole} from "@/lib/server/session"
import {DashboardShell} from "@/components/dashboard/shell"
import {Overview} from "@/components/dashboard/overview"
import {Bookings} from "@/components/dashboard/bookings"

export default async function Page({searchParams}:{searchParams:Promise<{tab?:string}>}){
  const user=await requireRole("customer")
  const {tab}=await searchParams
  const sections=[
    {key:"overview",label:"Overview",icon:"dashboard",view:<Overview role={user.role}/>},
    {key:"bookings",label:"My bookings",icon:"bookings",view:<Bookings/>},
  ] as const
  const current=sections.find(item=>item.key===tab)??sections[0]
  return <DashboardShell title={current.label} subtitle={"Welcome, "+(user.businessName||user.name)} roleLabel="Customer"
    nav={[...sections.map(({key,label,icon})=>({href:"/dashboard/customer?tab="+key,label,icon,active:key===current.key})),
      {href:"/profile",label:"Profile settings",icon:"profile"}]}>
    {current.view}
  </DashboardShell>
}
