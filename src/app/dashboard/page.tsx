import { redirect } from "next/navigation";
import { requireUser } from "@/lib/server/session";
import { getDashboardPath } from "@/lib/utils";

export default async function DashboardIndex() {
  const user = await requireUser();
  redirect(getDashboardPath(user.role));
}
