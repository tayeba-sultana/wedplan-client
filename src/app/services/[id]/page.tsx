import {requireUser} from "@/lib/server/session"
import {Details} from "@/components/details"

export default async function Page({params}:{params:Promise<{id:string}>}){
  const {id}=await params
  const user=await requireUser("/services/"+encodeURIComponent(id))
  return <Details id={id} customer={user.role==="customer"}/>
}
