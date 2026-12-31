"use client"
import {useState} from "react"
import {Button} from "../ui/button"
import {type Service} from "../catalog"
import {categories,categoryLabel} from "../categories"
import {request,useSave} from "../data"

export function Editor({service,close,done}:{service?:Service,close:()=>void,done:()=>void}){
  const {busy,save}=useSave()
  const [images,setImages]=useState(service?.images.join("\n")||"")
  return <form className="panel fields" onSubmit={event=>{
    event.preventDefault()
    const fields=Object.fromEntries(new FormData(event.currentTarget))
    const body={...fields,currency:"BDT",price:Number(fields.price),images:images.split("\n").map(url=>url.trim()).filter(Boolean)}
    save(()=>request(service?"vendor/services/"+service.id:"vendor/services",service?"PATCH":"POST",body),
      service?"Changes saved":"Submitted for review",done)
  }}>
    <h2 className="font-serif text-2xl">{service?"Edit":"Add"} service</h2>
    <label>Name<input name="name" required minLength={2} maxLength={120} defaultValue={service?.name}/></label>
    <div className="fields sm:grid-cols-2">
      <label>Category<select name="category" defaultValue={service?.category}>
        {Object.keys(categories).map(c=><option key={c} value={c}>{categoryLabel(c)}</option>)}
      </select></label>
      <label>Price (৳ BDT)<input type="number" required min="0" step="0.01" name="price" defaultValue={service?.currency==="BDT"?service.price:undefined}/>
        {service && service.currency!=="BDT" && <small>Previous amount {service.price} {service.currency||"(legacy)"}. Enter a new BDT quote.</small>}</label>
    </div>
    <label>Location<input required name="location" minLength={2} maxLength={200} defaultValue={service?.location}/></label>
    <label>Summary<textarea name="shortDescription" maxLength={300} defaultValue={service?.shortDescription}/></label>
    <label>Description<textarea required rows={5} minLength={10} maxLength={5000} name="description" defaultValue={service?.description}/></label>
    <label>Upload a photo (up to 5 MB)
      <input type="file" disabled={busy} accept="image/jpeg,image/png,image/webp,image/gif" onChange={event=>{
        const file=event.target.files?.[0]
        event.target.value=""
        if(!file)return
        const form=new FormData()
        form.set("image",file)
        save(async()=>{
          if(file.size>5*1024*1024)throw Error("Choose a file up to 5 MB.")
          if(images.trim().split("\n").length>=10)throw Error("Remove an image first.")
          const {url}=await request<{url:string}>("uploads/image","POST",form)
          setImages(old=>[old.trim(),url].filter(Boolean).join("\n"))
        },"Photo uploaded",()=>{})
      }}/>
    </label>
    <label>Image URLs (one per line, up to ten)<textarea required value={images} onChange={e=>setImages(e.target.value)}/></label>
    <div className="actions">
      <Button disabled={busy}>{busy?"Saving…":"Save service"}</Button>
      <Button disabled={busy} type="button" variant="outline" onClick={close}>Cancel</Button>
    </div>
  </form>
}
