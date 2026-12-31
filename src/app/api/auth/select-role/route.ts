import { NextResponse } from "next/server";
import { getAuth } from "@/lib/auth";
import { getNativeUsersCollection } from "@/lib/server/db";
import { ObjectId } from "mongodb";

type PublicRole = "customer" | "vendor";

function isPublicRole(value: unknown): value is PublicRole {
  return value === "customer" || value === "vendor";
}

export async function POST(request: Request) {
  const auth = await getAuth();
  const session = await auth.api.getSession({ headers: request.headers });
  if (!session?.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = (await request.json().catch(() => ({}))) as {
    role?: unknown;
    businessName?: unknown;
  };

  if (!isPublicRole(body.role)) {
    return NextResponse.json({ error: "Invalid role selection." }, { status: 400 });
  }

  const businessName =
    body.role === "vendor" && typeof body.businessName === "string"
      ? body.businessName.trim().slice(0, 120)
      : "";

  if (body.role === "vendor" && !businessName) {
    return NextResponse.json(
      { error: "Business name is required for vendor accounts." },
      { status: 400 }
    );
  }

  const users = await getNativeUsersCollection();
  const userId = session.user.id;
  // Atomic one-time selection: only updates if roleSelected is not yet true.
  const filter = ObjectId.isValid(userId)
    ? { _id: new ObjectId(userId), roleSelected: { $ne: true } }
    : { id: userId, roleSelected: { $ne: true } };

  const result = await users.updateOne(filter, {
    $set: {
      role: body.role,
      businessName,
      roleSelected: true,
      updatedAt: new Date(),
    },
  });

  if (result.matchedCount === 0) {
    // Either user missing or role already selected - fetch to distinguish.
    const existing = await users.findOne(
      ObjectId.isValid(userId) ? { _id: new ObjectId(userId) } : { id: userId },
      { projection: { role: 1, roleSelected: 1 } }
    );
    if (existing?.roleSelected) {
      return NextResponse.json(
        { error: "Role has already been selected.", role: existing.role },
        { status: 409 }
      );
    }
    return NextResponse.json({ error: "User not found." }, { status: 404 });
  }

  return NextResponse.json({ ok: true, role: body.role });
}
