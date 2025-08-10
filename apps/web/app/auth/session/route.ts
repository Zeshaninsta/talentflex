import { NextResponse } from "next/server"
import { getUserFromCookies } from "../../../lib/server/session"

export async function GET() {
  const user = await getUserFromCookies()
  return NextResponse.json({ user })
}