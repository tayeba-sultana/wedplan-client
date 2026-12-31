"use client"
import {Button} from "@/components/ui/button"

export default function ErrorPage({reset}:{reset:()=>void}){
  return <main className="wrap py-16" role="alert">
    <h1 className="heading">We couldn’t load this page.</h1>
    <Button onClick={reset}>Try again</Button>
  </main>
}
