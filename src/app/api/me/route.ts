import { NextResponse } from "next/server";
import { getAuth } from "@/lib/auth";
import { getNativeUsersCollection } from "@/lib/server/db";
import { ObjectId } from "mongodb";

export async function GET(request: Request) {
  const auth = await getAuth();
  const session = await auth.api.getSession({ headers: request.headers });
  if (!session?.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const users = await getNativeUsersCollection();
  const userId = session.user.id;
  const user = await users.findOne(
    ObjectId.isValid(userId) ? { _id: new ObjectId(userId) } : { id: userId },
    {
      projection: {
        name: 1,
        email: 1,
        image: 1,
        role: 1,
        isBlocked: 1,
        businessName: 1,
        subscriptionPlan: 1,
        subscriptionExpiresAt: 1,
        roleSelected: 1,
        createdAt: 1,
      },
    }
  );

  if (!user) {
    return NextResponse.json({ error: "User not found." }, { status: 404 });
  }
  if (user.isBlocked) {
    return NextResponse.json({ error: "Account is blocked." }, { status: 403 });
  }

  return NextResponse.json({
    user: {
      id: String(user._id),
      name: user.name,
      email: user.email,
      image: user.image ?? null,
      role: user.role ?? "customer",
      isBlocked: Boolean(user.isBlocked),
      businessName: user.businessName ?? "",
      subscriptionPlan: user.subscriptionPlan === "premium" && new Date(user.subscriptionExpiresAt as Date).getTime() > Date.now() ? "premium" : "free",
      subscriptionExpiresAt: user.subscriptionExpiresAt ?? null,
      roleSelected: Boolean(user.roleSelected),
      createdAt: user.createdAt ?? null,
    },
  });
}
