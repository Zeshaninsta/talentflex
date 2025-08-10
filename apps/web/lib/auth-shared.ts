// Shared auth utilities for client, server, and middleware.

export type Role = "ADMIN" | "USER" | "EMPLOYER"

export function roleHomePath(role: Role): string {
  switch (role) {
    case "ADMIN":
      return "/feed"
    case "USER":
      return "/home"
    case "EMPLOYER":
      return "/news"
    default:
      return "/auth/login"
  }
}

// Optimistic JWT payload decode (no signature verification).
// Use on client and middleware for quick routing decisions.
// Do secure verification in server-side code that protects data.
export function decodeJwtPayload<T = unknown>(token: string): T | null {
  const parts = token.split(".")
  if (parts.length < 2) return null
  try {
    const payloadPart = parts[1]
    if (!payloadPart) return null
    const b64 = payloadPart.replace(/-/g, "+").replace(/_/g, "/")
    const padding = "=".repeat((4 - (b64.length % 4)) % 4)
    const b64Padded = b64 + padding
    const jsonStr = typeof atob !== "undefined" ? atob(b64Padded) : Buffer.from(b64Padded, "base64").toString("binary")
    return JSON.parse(jsonStr) as T
  } catch {
    return null
  }
}

export type SharedUser = {
  name: string
  email: string
  role: Role
}

// Parse a cookie value that may be a JWT or a plain JSON string.
export function parseUserFromCookieValue(value: string | undefined | null): SharedUser | null {
  if (!value) return null

  // 1) Try JWT
  const jwtPayload = decodeJwtPayload<{ name?: string; email?: string; role?: string }>(value)
  let name = jwtPayload?.name
  let email = jwtPayload?.email
  let roleRaw = jwtPayload?.role

  // 2) Fallback: plain JSON
  if (!email || !roleRaw) {
    try {
      const obj = JSON.parse(value) as { name?: string; email?: string; role?: string }
      name = name ?? obj.name
      email = email ?? obj.email
      roleRaw = roleRaw ?? obj.role
    } catch {
      // ignore
    }
  }

  if (!email || !roleRaw) return null
  const upper = roleRaw.toUpperCase()
  if (upper !== "ADMIN" && upper !== "USER" && upper !== "EMPLOYER") return null

  return {
    name: name ?? "User",
    email,
    role: upper as Role,
  }
}
