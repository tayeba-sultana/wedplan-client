import {requireRole} from "@/lib/server/session"
import {DashboardShell} from "@/components/dashboard/shell"
import {Overview} from "@/components/dashboard/overview"
import {Users} from "@/components/dashboard/users"
import {Moderation} from "@/components/dashboard/moderation"
import {Transactions} from "@/components/dashboard/transactions"

export default async function Page({searchParams}:{searchParams:Promise<{tab?:string}>}){
  const user=await requireRole("admin")
  const {tab}=await searchParams
  const sections=[
    {key:"overview",label:"Overview",icon:"dashboard",view:<Overview role={user.role}/>},
    {key:"users",label:"Manage users",icon:"admin",view:<Users/>},
    {key:"services",label:"Manage services",icon:"vendor",view:<Moderation/>},
    {key:"transactions",label:"Transactions",icon:"admin",view:<Transactions/>},
  ] as const
  const current=sections.find(item=>item.key===tab)??sections[0]
  return <DashboardShell title={current.label} subtitle={"Welcome, "+(user.businessName||user.name)} roleLabel="Admin"
    nav={[...sections.map(({key,label,icon})=>({href:"/dashboard/admin?tab="+key,label,icon,active:key===current.key})),
      {href:"/profile",label:"Profile settings",icon:"profile"}]}>
    {current.view}
  </DashboardShell>
}
