"use client"
import {useState} from "react"
import {ImagePicker,ImagePreview,useImageUpload} from "./image-picker"
import {useRouter} from "next/navigation"
import {useSession} from "@/lib/auth-client"
import {request,useSave} from "./data"
import {Button} from "./ui/button"

type Profile={name:string,businessName:string,phone:string,location:string,bio:string,image?:string|null}
export function ProfileForm({profile,vendor}:{profile:Profile,vendor:boolean}){
  const {busy,save}=useSave()
  const [photo,setPhoto]=useState<string|null>()
  const image=photo===undefined ? profile.image : photo
  const {upload,uploading}=useImageUpload()
  const router=useRouter()
  const session=useSession()
  return <form className="panel fields mt-6" onSubmit={event=>{
    event.preventDefault()
    if(uploading)return
    const fields=Object.fromEntries(new FormData(event.currentTarget))
    const body=photo===undefined ? fields : {...fields,image:photo}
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
    <fieldset className="grid gap-2">
      <legend className="mb-2">Profile photo (optional)</legend>
      {image && !uploading && <ImagePreview src={image} alt="Profile photo"/>}
      <ImagePicker disabled={busy||uploading} uploading={uploading} onChoose={async file=>setPhoto(await upload(file))}/>
      {image && !uploading && <Button type="button" variant="ghost" size="sm" className="justify-self-start"
        disabled={busy} onClick={()=>setPhoto(null)}>Remove Photo</Button>}
    </fieldset>
    <label>About you<textarea name="bio" maxLength={1000} defaultValue={profile.bio}/></label>
    <Button disabled={busy||uploading}>{busy?"Saving…":"Save changes"}</Button>
  </form>
}
