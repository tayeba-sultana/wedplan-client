"use client"
import Script from "next/script"

export function Reveal(){
  return <Script src="https://cdn.jsdelivr.net/npm/motion@12.23.12/dist/motion.js" onReady={()=>{
    const motion=(window as Window & {Motion?:{animate:(selector:string,frames:object,options:object)=>void}}).Motion
    if(!matchMedia("(prefers-reduced-motion: reduce)").matches)
      motion?.animate("#intro",{y:[18,0],opacity:[0.65,1]},{duration:.65})
  }}/>
}
