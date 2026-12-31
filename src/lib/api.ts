/**
 * Reusable authenticated API helper for calling the WedPlan Express server.
 *
 * - Retrieves a short-lived JWT via Better Auth's JWT plugin endpoint.
 * - Sends it as `Authorization: Bearer <token>`.
 * - Does NOT store tokens in localStorage (kept only in memory per call).
 */
import { authClient } from "./auth-client";

const API_BASE = (process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000").replace(/\/$/, "");

export type ApiResult<T> =
  | { ok: true; data: T; status: number }
  | { ok: false; error: string; status: number; code?: string };

async function getAccessToken(): Promise<string | null> {
  try {
    // Better Auth JWT client plugin exposes token(); fall back to direct fetch.
    const anyClient = authClient as unknown as {
      token?: () => Promise<{ data?: { token?: string }; error?: unknown }>;
    };
    if (typeof anyClient.token === "function") {
      const res = await anyClient.token();
      return res.data?.token ?? null;
    }
    const res = await fetch("/api/auth/token", { credentials: "include" });
    if (!res.ok) return null;
    const data = (await res.json()) as { token?: string };
    return data.token ?? null;
  } catch {
    return null;
  }
}

export async function apiFetch<T = unknown>(
  path: string,
  init: RequestInit = {}
): Promise<ApiResult<T>> {
  const endpoint = path.split("?")[0];
  const publicRead = (!init.method || init.method === "GET") &&
    (endpoint === "/api/services" || endpoint === "/api/services/categories");
  const token = publicRead ? null : await getAccessToken();
  if (!token && endpoint === "/api/uploads/image") {
    return { ok: false, status: 401, error: "Sign in again before uploading an image." };
  }
  const headers = new Headers(init.headers || {});
  headers.set("Accept", "application/json");
  if (init.body && !(init.body instanceof FormData) && !headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json");
  }
  if (token) {
    headers.set("Authorization", `Bearer ${token}`);
  }

  let response: Response;
  try {
    response = await fetch(`${API_BASE}${path.startsWith("/") ? path : `/${path}`}`, {
      ...init,
      headers,
      credentials: "omit",
    });
  } catch {
    return { ok: false, status: 0, error: "Unable to reach the server. Please try again." };
  }

  const payload = await response.json().catch(() => null) as
    | { success?: boolean; error?: { message?: string; code?: string }; message?: string }
    | T
    | null;

  if (!response.ok) {
    const errObj = (payload && typeof payload === "object" && "error" in (payload as object))
      ? (payload as { error?: { message?: string; code?: string } }).error
      : undefined;
    return {
      ok: false,
      status: response.status,
      error: errObj?.message || (payload as { message?: string })?.message || "Request failed.",
      code: errObj?.code,
    };
  }

  return { ok: true, status: response.status, data: payload as T };
}

export { getAccessToken };
