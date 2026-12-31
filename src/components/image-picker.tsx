"use client"

import Image from "next/image"
import {useEffect, useRef, useState} from "react"
import {ImagePlus, Loader2} from "lucide-react"
import {toast} from "sonner"
import {request} from "./data"
import {Button} from "./ui/button"

const types = ["image/jpeg", "image/png", "image/webp", "image/gif"]

export function useImageUpload() {
  const [uploading, setUploading] = useState(false)
  async function upload(file: File) {
    setUploading(true)
    try {
      const body = new FormData()
      body.set("image", file)
      const {url} = await request<{url:string}>("uploads/image", "POST", body)
      if (!/^https?:\/\//i.test(url)) throw Error("Upload returned no valid image URL.")
      return url
    } finally {
      setUploading(false)
    }
  }
  return {upload, uploading}
}

export function ImagePreview({src, alt}: {src:string, alt:string}) {
  if (!/^(https?:\/\/|blob:|\/weddings\/)/i.test(src)) return null
  return <Image unoptimized src={src} alt={alt} width={96} height={96}
    className="size-24 rounded-xl border border-rose-100 object-cover" />
}

type Props = {
  disabled:boolean
  uploading:boolean
  onChoose:(file:File)=>Promise<void> | void
  deferred?:boolean
  onClear?:()=>void
}

export function ImagePicker({disabled, uploading, onChoose, deferred, onClear}:Props) {
  const input = useRef<HTMLInputElement>(null)
  const [preview, setPreview] = useState("")
  useEffect(() => () => {
    if (preview) URL.revokeObjectURL(preview)
  }, [preview])

  async function choose(file?:File) {
    if (!file) return
    if (!types.includes(file.type)) return toast.error("Choose a JPEG, PNG, WebP or GIF.")
    if (!file.size || file.size > 5*1024*1024) return toast.error("Choose a non-empty image up to 5 MB.")
    setPreview(URL.createObjectURL(file))
    try {
      await onChoose(file)
      if (!deferred) toast.success("Image uploaded. Save the form to keep it.")
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Upload failed. Please retry.")
    } finally {
      if (!deferred) setPreview("")
    }
  }

  return <div className="grid gap-2 justify-items-start text-sm">
    {preview && <ImagePreview src={preview} alt="Selected image preview" />}
    <input ref={input} type="file" style={{display:"none"}} accept={types.join(",")}
      disabled={disabled || uploading} onChange={event=>{
        const file = event.target.files?.[0]
        event.target.value = ""
        void choose(file)
      }}/>
    <div className="flex flex-wrap gap-2">
      <Button type="button" variant="outline" disabled={disabled || uploading} onClick={()=>input.current?.click()}>
        {uploading ? <Loader2 className="size-4 animate-spin"/> : <ImagePlus className="size-4"/>}
        <span aria-live="polite">{uploading ? "Uploading..." : "Choose Image"}</span>
      </Button>
      {preview && onClear && <Button type="button" variant="ghost" disabled={disabled}
        onClick={()=>{setPreview(""); onClear()}}>Remove Photo</Button>}
    </div>
    <p className="text-xs text-stone-500">JPEG, PNG, WebP or GIF up to 5 MB</p>
  </div>
}
