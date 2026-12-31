import { getAuth } from "@/lib/auth";
import { toNextJsHandler } from "better-auth/next-js";
import { NextResponse } from "next/server";

function passwordError(password: unknown): string | null {
  if (typeof password !== "string") return "Password is required.";
  if (password.length < 6) return "Password must be at least 6 characters.";
  if (!/[A-Z]/.test(password)) return "Password must include an uppercase letter.";
  if (!/[a-z]/.test(password)) return "Password must include a lowercase letter.";
  return null;
}

async function maybeValidatePassword(request: Request): Promise<Response | null> {
  const url = new URL(request.url);
  // Validate password rules on auth endpoints that accept a password.
  if (!url.pathname.endsWith("/sign-up/email") && !url.pathname.endsWith("/sign-in/email")) {
    return null;
  }
  try {
    const clone = request.clone();
    const body = (await clone.json()) as { password?: unknown };
    const err = passwordError(body?.password);
    if (err) {
      return NextResponse.json({ message: err }, { status: 400 });
    }
  } catch {
    return NextResponse.json({ message: "Invalid request body." }, { status: 400 });
  }
  return null;
}

export async function GET(request: Request) {
  const auth = await getAuth();
  const handler = toNextJsHandler(auth as unknown as Parameters<typeof toNextJsHandler>[0]);
  return handler.GET(request);
}

export async function POST(request: Request) {
  const validationError = await maybeValidatePassword(request);
  if (validationError) return validationError;
  const auth = await getAuth();
  const handler = toNextJsHandler(auth as unknown as Parameters<typeof toNextJsHandler>[0]);
  return handler.POST(request);
}
