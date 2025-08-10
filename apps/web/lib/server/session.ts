import "server-only"
import { cookies } from "next/headers"
import { parseUserFromCookieValue, type SharedUser } from "../auth-shared"
const COOKIE_NAMES = ["userinfo", "userInfo"] as const

export async function getUserFromCookies(): Promise<SharedUser | null> {
  const store = await cookies()
  const value = store.get(COOKIE_NAMES[0])?.value ?? store.get(COOKIE_NAMES[1])?.value ?? null

  return parseUserFromCookieValue(value)
}
