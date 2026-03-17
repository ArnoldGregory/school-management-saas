"use server"

import { cookies } from "next/headers"
import type { User, UserRole } from "@/lib/types/database"

// Session management utilities
// This will integrate with Supabase when connected

export interface Session {
  user: User
  expiresAt: Date
}

export async function getSession(): Promise<Session | null> {
  // TODO: Integrate with Supabase auth
  // For now, return mock session for development
  const sessionCookie = (await cookies()).get("session")

  if (!sessionCookie) {
    return null
  }

  try {
    const session = JSON.parse(sessionCookie.value) as Session

    // Check if session is expired
    if (new Date(session.expiresAt) < new Date()) {
      await deleteSession()
      return null
    }

    return session
  } catch {
    return null
  }
}

export async function createSession(user: User): Promise<void> {
  const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000) // 7 days

  const session: Session = {
    user,
    expiresAt,
  }

  const cookieStore = await cookies()
  cookieStore.set("session", JSON.stringify(session), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    expires: expiresAt,
    path: "/",
  })
}

export async function deleteSession(): Promise<void> {
  const cookieStore = await cookies()
  cookieStore.delete("session")
}

export async function requireAuth(): Promise<User> {
  const session = await getSession()

  if (!session) {
    throw new Error("Unauthorized")
  }

  return session.user
}

export async function requireRole(allowedRoles: UserRole[]): Promise<User> {
  const user = await requireAuth()

  if (!allowedRoles.includes(user.role)) {
    throw new Error("Forbidden")
  }

  return user
}
