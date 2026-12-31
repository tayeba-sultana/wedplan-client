import {Crown} from "lucide-react"

export function PremiumBadge() {
  return <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2 py-1 text-xs font-semibold tracking-normal text-amber-950">
    <Crown className="size-3" aria-hidden="true"/> Premium
  </span>
}
