import { betterAuth } from "better-auth";
import { mongodbAdapter } from "better-auth/adapters/mongodb";
import { jwt } from "better-auth/plugins";
import { nextCookies } from "better-auth/next-js";
import { getDb, getMongoClient } from "./server/db";

export type UserRole = "customer" | "vendor" | "admin";

const baseURL =
  process.env.BETTER_AUTH_URL || process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";
const secret = process.env.BETTER_AUTH_SECRET;
if (!secret) {
  // Don't throw during build-time module evaluation in environments that don't need auth.
  console.warn("[auth] BETTER_AUTH_SECRET is not set.");
}

function sanitizeName(name: unknown): string {
  if (typeof name !== "string") return "User";
  const trimmed = name.trim().slice(0, 80);
  return trimmed || "User";
}

async function buildAuth() {
  const [db, client] = await Promise.all([getDb(), getMongoClient()]);
  return betterAuth({
    appName: "WedPlan",
    baseURL,
    secret: secret!,
    trustedOrigins: [baseURL, "http://localhost:3000", "http://localhost:3001"].filter(Boolean),
    database: mongodbAdapter(db, { client }),
    emailAndPassword: {
      enabled: true,
      minPasswordLength: 6,
      maxPasswordLength: 128,
      autoSignIn: true,
    },
    socialProviders: {
      google: {
        clientId: process.env.GOOGLE_CLIENT_ID || "",
        clientSecret: process.env.GOOGLE_CLIENT_SECRET || "",
        enabled: Boolean(process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET),
      },
    },
    session: {
      expiresIn: 60 * 60 * 24 * 7, // 7 days
      updateAge: 60 * 60 * 24,
      cookieCache: { enabled: true, maxAge: 5 * 60 },
    },
    user: {
      additionalFields: {
        role: { type: "string", required: false, defaultValue: "customer", input: false },
        isBlocked: { type: "boolean", required: false, defaultValue: false, input: false },
        businessName: { type: "string", required: false, defaultValue: "", input: false },
        subscriptionPlan: { type: "string", required: false, defaultValue: "free", input: false },
        subscriptionExpiresAt: { type: "date", required: false, defaultValue: null, input: false },
        roleSelected: { type: "boolean", required: false, defaultValue: false, input: false },
      },
    },
    databaseHooks: {
      user: {
        create: {
          before: async (user) => {
            // Force server-owned defaults. Never allow admin or arbitrary privileged fields.
            return {
              data: {
                ...user,
                name: sanitizeName(user.name),
                role: "customer",
                isBlocked: false,
                businessName: "",
                subscriptionPlan: "free",
                subscriptionExpiresAt: null,
                roleSelected: false,
              },
            };
          },
        },
        update: {
          before: async (userData) => {
            // Strip server-owned fields from any public/profile update attempt.
            const safe = { ...(userData as Record<string, unknown>) };
            delete safe.role;
            delete safe.isBlocked;
            delete safe.subscriptionPlan;
            delete safe.subscriptionExpiresAt;
            delete safe.roleSelected;
            if (typeof safe.name === "string") safe.name = sanitizeName(safe.name);
            if (typeof safe.businessName === "string") {
              safe.businessName = safe.businessName.trim().slice(0, 120);
            }
            return { data: safe };
          },
        },
      },
    },
    plugins: [
      jwt({
        jwt: {
          issuer: baseURL,
          audience: process.env.JWT_AUDIENCE || "wedplan-api",
          expirationTime: "15m",
          definePayload: ({ user }) => ({
            sub: user.id,
            email: user.email,
            name: user.name,
          }),
        },
      }),
      nextCookies(), // must be last
    ],
  });
}

export type Auth = Awaited<ReturnType<typeof buildAuth>>;

const globalForAuth = globalThis as unknown as { _auth?: Auth };

export async function getAuth(): Promise<Auth> {
  if (!globalForAuth._auth) {
    globalForAuth._auth = await buildAuth();
  }
  return globalForAuth._auth;
}
