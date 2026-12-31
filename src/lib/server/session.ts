import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { getAuth } from "@/lib/auth";
import { getNativeUsersCollection } from "@/lib/server/db";
import { ObjectId } from "mongodb";

export type AppUser = {
  id: string;
  name: string;
  email: string;
  image?: string | null;
  role: "customer" | "vendor" | "admin";
  isBlocked: boolean;
  phone:string; location:string; bio:string; businessName: string;
  subscriptionPlan: string;
  subscriptionExpiresAt: Date | null;
  roleSelected: boolean;
};

export async function getCurrentUser(): Promise<AppUser | null> {
  const auth = await getAuth();
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session?.user) return null;

  const users = await getNativeUsersCollection();
  const userId = session.user.id;
  const user = await users.findOne(
    ObjectId.isValid(userId) ? { _id: new ObjectId(userId) } : { id: userId }
  );
  if (!user) return null;

  return {
    id: String(user._id),
    name: (user.name as string) || "",
    email: (user.email as string) || "",
    image: (user.image as string | null) ?? null,
    role: ((user.role as AppUser["role"]) || "customer"),
    isBlocked: Boolean(user.isBlocked),
    phone:String(user.phone||""), location:String(user.location||""), bio:String(user.bio||""), businessName: (user.businessName as string) || "",
    subscriptionPlan: user.subscriptionPlan === "premium" && new Date(user.subscriptionExpiresAt as Date).getTime() > Date.now() ? "premium" : "free",
    subscriptionExpiresAt: (user.subscriptionExpiresAt as Date | null) ?? null,
    roleSelected: Boolean(user.roleSelected),
  };
}

export async function requireUser(returnTo?:string): Promise<AppUser> {
  const user = await getCurrentUser();
  if (!user) redirect(returnTo ? "/sign-in?callbackUrl="+encodeURIComponent(returnTo) : "/sign-in");
  if (user.isBlocked) redirect("/blocked");
  if (!user.roleSelected) redirect("/select-role");
  return user;
}

export async function requireRole(role: AppUser["role"]): Promise<AppUser> {
  const user = await requireUser();
  if (user.role !== role) {
    // Send them to their own dashboard instead of leaking info.
    redirect(
      user.role === "admin"
        ? "/dashboard/admin"
        : user.role === "vendor"
          ? "/dashboard/vendor"
          : "/dashboard/customer"
    );
  }
  return user;
}
