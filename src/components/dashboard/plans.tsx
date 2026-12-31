"use client"

import {useEffect, useState} from "react"
import {CheckCircle2, Loader2} from "lucide-react"
import {toast} from "sonner"
import {Resource, request} from "../data"
import {Button} from "../ui/button"

type Subscription = {
  active:number
  premium:boolean
  available:boolean
  subscriptionOpen:boolean
  confirmed:boolean
  expiresAt:string|null
}

function Upgrade() {
  const [busy,setBusy] = useState(false)
  async function checkout() {
    if (busy) return
    setBusy(true)
    try {
      const {url} = await request<{url:string}>("vendor/checkout","POST",{})
      if (new URL(url).origin !== "https://checkout.stripe.com") throw Error("Invalid Checkout address.")
      toast.info("Opening Stripe test checkout...")
      window.location.assign(url)
    } catch (error) {
      setBusy(false)
      toast.error(error instanceof Error ? error.message : "Unable to open test checkout.")
    }
  }
  return <Button onClick={checkout} disabled={busy}>
    {busy && <Loader2 className="size-4 animate-spin"/>}
    {busy ? "Opening checkout..." : "Upgrade to Premium"}
  </Button>
}

export function Plans() {
  return <Resource<Subscription> path="vendor/subscription">
    {({active,premium,available,expiresAt,subscriptionOpen})=><div className="space-y-5">
      <div className="rounded-xl bg-amber-50 p-4 text-sm text-amber-950">
        <strong>Stripe test mode</strong> · Use test card details only. No real money is charged.
      </div>
      <p>You have {active} active {active===1?"service":"services"}.</p>
      <div className="grid gap-5 sm:grid-cols-2">
        <article className={"panel "+(!premium?"ring-2 ring-rose-700":"")}>
          <p className="eyebrow">{premium?"Basic plan":"Current plan"}</p>
          <h2 className="font-serif text-3xl">Free</h2>
          <p className="text-xl">৳0</p>
          <p>Up to three active services</p>
        </article>
        <article className={"panel "+(premium?"ring-2 ring-rose-700":"")}>
          <p className="eyebrow">{premium?"Current plan":"Monthly subscription"}</p>
          <h2 className="font-serif text-3xl">Premium</h2>
          <p className="text-xl">৳500 BDT <span className="text-sm">per month</span></p>
          <p>Unlimited active services and a Premium badge on your listings.</p>
          {premium && expiresAt ? <p className="text-rose-800">Paid through {new Date(expiresAt).toLocaleDateString("en-GB")}</p>
            : subscriptionOpen ? <p>Renewal pending. Your Free limit applies until payment is confirmed.</p>
            : available ? <Upgrade/> : <p>Test checkout is currently unavailable.</p>}
        </article>
      </div>
      <p className="text-sm text-stone-600">When Premium ends, your three oldest active services stay published. You can manage paused listings in My services.</p>
    </div>}
  </Resource>
}

export function PaymentStatus({attempt}:{attempt:string}) {
  const [state,setState] = useState<"checking"|"confirmed"|"pending"|"error">("checking")
  const [revision,retry] = useState(0)
  useEffect(()=>{
    let stopped = false
    let timer: ReturnType<typeof setTimeout>
    async function check(remaining:number) {
      try {
        const data = await request<Subscription>("vendor/subscription?attempt="+encodeURIComponent(attempt))
        if (stopped) return
        if (data.confirmed && data.premium) {
          setState("confirmed")
          toast.success("Test payment confirmed. Premium is active.")
        } else if (remaining && attempt) {
          timer = setTimeout(()=>void check(remaining-1), 2000)
        } else setState("pending")
      } catch {
        if (stopped) return
        setState("error")
        toast.error("Could not verify your subscription.")
      }
    }
    void check(9)
    return ()=>{stopped=true; clearTimeout(timer)}
  },[attempt,revision])

  return <div aria-live="polite" className="space-y-3">
    {state==="checking" ? <h1 className="flex items-center gap-2 text-xl"><Loader2 className="animate-spin"/>Checking test payment...</h1>
      : state==="confirmed" ? <>
        <CheckCircle2 className="size-10 text-emerald-700"/>
        <h1 className="heading">Premium is active</h1>
        <p>Your ৳500 monthly test payment was confirmed. You can now publish unlimited services.</p>
      </> : <>
        <h1 className="heading">{state==="error"?"Verification unavailable":"Payment not confirmed"}</h1>
        <p>Check your subscription before starting another test checkout.</p>
        <Button onClick={()=>{setState("checking");retry(n=>n+1)}}>Check again</Button>
      </>}
  </div>
}
