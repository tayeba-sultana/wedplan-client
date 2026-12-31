"use client"

import Script from "next/script"
import {useEffect, useRef} from "react"

type Motion = {
  animate: (element: Element, frames: {opacity:number[], y:number[]},
    options: {duration:number, delay:number, ease:string}) => {complete:()=>void}
  inView: (element: Element, enter:()=>void) => ()=>void
}

const ready = "wedplan:motion-ready"

export function MotionScript() {
  return <Script src="https://cdn.jsdelivr.net/npm/motion@12.23.12/dist/motion.js"
    onReady={()=>{window.dispatchEvent(new Event(ready))}}/>
}

// Content starts visible so a delayed or unavailable script never blocks browsing.
export function Reveal({group=false, ...props}: React.ComponentPropsWithoutRef<"div"> & {group?:boolean}) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(()=>{
    const root = ref.current
    if (!root) return
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)")
    if (reduced.matches) return
    const cleanups: Array<()=>void> = []
    function stop() {
      window.removeEventListener(ready, start)
      cleanups.splice(0).forEach(cleanup=>cleanup())
    }
    function start() {
      const motion = (window as Window & {Motion?:Motion}).Motion
      if (!motion || !root || reduced.matches || cleanups.length) return
      const targets = group ? Array.from(root.children) : [root]
      targets.forEach((element, index)=>{
        const unobserve = motion.inView(element, ()=>{
          const animation = motion.animate(element, {opacity:[0.65,1], y:[group?10:16,0]},
            {duration:group?0.38:0.55, delay:(index%3)*0.045, ease:"easeOut"})
          cleanups.push(()=>animation.complete())
        })
        cleanups.push(unobserve)
      })
    }
    window.addEventListener(ready, start)
    reduced.addEventListener("change", stop)
    start()
    return ()=>{
      reduced.removeEventListener("change", stop)
      stop()
    }
  },[group])
  return <div ref={ref} {...props}/>
}
