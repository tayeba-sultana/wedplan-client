"use client"
import {Records} from "./records"

type Transaction={id:string,transactionId?:string,status?:string,provider?:string,amount?:number,currency?:string,createdAt?:string,bookingId?:string}
export function Transactions(){
  return <Records<Transaction,"transactions"> name="transactions" filters={{status:[]}}>
    {t=><article key={t.id} className="panel">
      <p className="eyebrow">{t.status||"Status unavailable"}</p>
      <h2 className="font-serif text-xl">{t.amount??"Amount unavailable"} {t.currency}</h2>
      <p>{t.provider} · {t.transactionId||t.id}</p>
      {t.bookingId&&<p>Booking {t.bookingId}</p>}
      <p>{t.createdAt?.slice(0,10)}</p>
    </article>}
  </Records>
}
