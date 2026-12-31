"use client"
import {useState} from "react"
import {ImagePicker,ImagePreview,useImageUpload} from "../image-picker"
import {Button} from "../ui/button"
import {type Service} from "../catalog"
import {categories,categoryLabel} from "../categories"
import {request,useSave} from "../data"

export function Editor({service,close,done}:{service?:Service,close:()=>void,done:()=>void}){
  const {busy,save}=useSave()
  const [images,setImages]=useState(service?.images.join("\n")||"")
  const {upload,uploading}=useImageUpload()
  const urls=images.split("\n").map(url=>url.trim()).filter(Boolean)
  return <form className="panel fields" onSubmit={event=>{
    event.preventDefault()
    if(uploading)return
    const fields=Object.fromEntries(new FormData(event.currentTarget))
    const body={...fields,currency:"BDT",price:Number(fields.price),images:urls}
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
    <fieldset className="grid gap-3">
      <legend className="mb-2">Service images ({urls.length}/10)</legend>
      <div className="flex flex-wrap gap-3">
        {urls.map((src,index)=><div key={index} className="grid justify-items-center">
          <ImagePreview src={src} alt={"Service image "+(index+1)}/>
          <Button type="button" variant="ghost" size="sm" disabled={busy||uploading}
            aria-label={"Remove image "+(index+1)}
            onClick={()=>setImages(urls.filter((_,i)=>i!==index).join("\n"))}>Remove</Button>
        </div>)}
      </div>
      <ImagePicker disabled={busy||urls.length>=10} uploading={uploading} onChoose={async file=>{
        const url=await upload(file)
        setImages([...urls,url].join("\n"))
      }}/>
    </fieldset>
    <label>Image URLs (one per line, up to ten)<textarea required readOnly={busy||uploading} value={images} onChange={e=>setImages(e.target.value)}/></label>
    <div className="actions">
      <Button disabled={busy||uploading}>{busy?"Saving…":"Save service"}</Button>
      <Button type="button" disabled={busy||uploading} variant="outline" onClick={close}>Cancel</Button>
    </div>
  </form>
}
