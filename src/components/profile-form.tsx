"use client"
import {useRouter} from "next/navigation"
import {useSession} from "@/lib/auth-client"
import {request,useSave} from "./data"
import {Button} from "./ui/button"

type Profile={name:string,businessName:string,phone:string,location:string,bio:string,image?:string|null}
export function ProfileForm({profile,vendor}:{profile:Profile,vendor:boolean}){
  const {busy,save}=useSave()
  const router=useRouter()
  const session=useSession()
  return <form className="panel fields mt-6" onSubmit={event=>{
    event.preventDefault()
    const body=Object.fromEntries(new FormData(event.currentTarget))
    save(()=>request("profile","PATCH",body),"Profile saved",()=>{
      session.refetch()
      router.refresh()
    })
  }}>
    <h2 className="font-serif text-2xl">Profile settings</h2>
    <label>Name<input required name="name" maxLength={100} defaultValue={profile.name}/></label>
    {vendor&&<label>Business name<input name="businessName" maxLength={150} defaultValue={profile.businessName}/></label>}
    <label>Phone<input type="tel" name="phone" maxLength={40} defaultValue={profile.phone}/></label>
    <label>Location<input name="location" maxLength={200} defaultValue={profile.location}/></label>
    <label>Photo URL<input type="url" name="image" maxLength={1000} defaultValue={profile.image||""}/></label>
    <label>About you<textarea name="bio" maxLength={1000} defaultValue={profile.bio}/></label>
    <Button disabled={busy}>{busy?"Saving…":"Save changes"}</Button>
  </form>
}
