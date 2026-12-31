"use client"
import {useRouter} from "next/navigation"
import {request,useSave} from "./data"
import {Button} from "./ui/button"

export function BookingForm({id}:{id:string}){
  const router=useRouter()
  const {busy,save}=useSave()
  return <form className="panel fields" onSubmit={event=>{
    event.preventDefault()
    const data=Object.fromEntries(new FormData(event.currentTarget))
    save(()=>request("customer/bookings","POST",{...data,serviceId:id}),"Booking requested",()=>router.push("/dashboard/customer?tab=bookings"))
  }}>
    <h2 className="font-serif text-2xl">Request a booking</h2>
    <label>Event date<input required type="date" name="eventDate"/></label>
    <label>Event location<input required minLength={2} maxLength={300} name="eventLocation"/></label>
    <label>Message (optional)<textarea name="message" maxLength={2000}/></label>
    <Button disabled={busy}>{busy?"Sending…":"Send booking request"}</Button>
  </form>
}
