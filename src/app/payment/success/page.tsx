import {PaymentStatus} from "@/components/dashboard/plans"

export default async function Success({searchParams}:{searchParams:Promise<{attempt?:string}>}) {
  const {attempt} = await searchParams
  return <PaymentStatus attempt={typeof attempt==="string"?attempt:""}/>
}
