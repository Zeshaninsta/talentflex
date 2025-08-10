import { NextResponse, type NextRequest } from "next/server"

// Cookie names you might use. The prompt says "userinfo" (lowercase) but
// previous code used "userInfo". We'll check both safely.
const COOKIE_NAMES = ["userinfo", "userInfo"] as const

type Role = "ADMIN" | "USER" | "EMPLOYER"

// Map a role to its home route.
function roleHomePath(role: Role): string {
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

// Try to parse a JWT payload without verifying the signature.
// Middleware should be lightweight and do optimistic checks only.
// Perform signature verification and authorization checks on the server-side.
function decodeJwtPayload<T = unknown>(token: string): T | null {
  const parts = token.split(".")
  if (parts.length < 2) return null

  try {
    const payloadPart = parts[1]
    if (!payloadPart) return null

    // base64url -> base64
    const b64 = payloadPart.replace(/-/g, "+").replace(/_/g, "/")
    const padding = "=".repeat((4 - (b64.length % 4)) % 4)
    const b64Padded = b64 + padding
    const jsonStr = atob(b64Padded)
    return JSON.parse(jsonStr) as T
  } catch {
    return null
  }
}

// Extract role (uppercase) from the cookie. Supports either a JWT string
// or (as a fallback) a JSON string with a "role" field.
function getRoleFromCookie(req: NextRequest): Role | null {
  // Find the first matching cookie name present
  const cookieValue = COOKIE_NAMES.map((n) => req.cookies.get(n)?.value).find(Boolean) ?? null
  if (!cookieValue) return null

  // 1) Try JWT decode
  const jwtPayload = decodeJwtPayload<{ role?: string }>(cookieValue)
  let roleCandidate: string | undefined = jwtPayload?.role

  // 2) Fallback: if not a JWT, try parse as JSON
  if (!roleCandidate) {
    try {
      const parsed = JSON.parse(cookieValue) as { role?: string }
      roleCandidate = parsed?.role
    } catch {
      // ignore
    }
  }

  if (!roleCandidate) return null

  // Normalize to uppercase as per your cookie design ("ADMIN", "USER", "EMPLOYER")
  const upper = roleCandidate.toUpperCase()
  if (upper === "ADMIN" || upper === "USER" || upper === "EMPLOYER") {
    return upper
  }
  return null
}

const AUTH_PAGES = ["/auth/login", "/auth/signup"]

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl
  const role = getRoleFromCookie(req)

  // If user is authenticated, keep them away from auth pages
  if (AUTH_PAGES.includes(pathname)) {
    if (role) {
      const target = roleHomePath(role)
      if (pathname !== target) {
        return NextResponse.redirect(new URL(target, req.url))
      }
    }
    return NextResponse.next()
  }

  // Protected namespaces by role
  if (pathname.startsWith("/admin")) {
    if (!role) return NextResponse.redirect(new URL("/auth/login", req.url))
    if (role !== "ADMIN") return NextResponse.redirect(new URL("/auth/login", req.url))
    return NextResponse.next()
  }

  if (pathname.startsWith("/user")) {
    if (!role) return NextResponse.redirect(new URL("/auth/login", req.url))
    if (role !== "USER") return NextResponse.redirect(new URL("/auth/login", req.url))
    return NextResponse.next()
  }

  if (pathname.startsWith("/employer")) {
    if (!role) return NextResponse.redirect(new URL("/auth/login", req.url))
    if (role !== "EMPLOYER") return NextResponse.redirect(new URL("/auth/login", req.url))
    return NextResponse.next()
  }

  // If the middleware is matched on other paths, just continue
  return NextResponse.next()
}

// Limit where the middleware runs for efficiency.
// Adjust as needed if you want checks to run on more routes.
export const config = {
  matcher: ["/auth/login", "/auth/signup", "/admin/:path*", "/user/:path*", "/employer/:path*"],
}
