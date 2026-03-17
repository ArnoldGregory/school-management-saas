"use server"

import { redirect } from "next/navigation"
import { createSession, deleteSession } from "./session"
import type { User } from "@/lib/types/database"

export async function signIn(email: string, password: string) {
  // TODO: Integrate with Supabase auth
  // For now, mock authentication for development

  // Mock user data - replace with actual Supabase auth
  const mockUser: User = {
    id: "1",
    email,
    role: email.includes("admin")
      ? "admin"
      : email.includes("teacher")
        ? "teacher"
        : email.includes("parent")
          ? "parent"
          : "student",
    firstName: "Demo",
    lastName: "User",
    createdAt: new Date(),
    updatedAt: new Date(),
  }

  await createSession(mockUser)

  // Redirect based on role
  switch (mockUser.role) {
    case "admin":
      redirect("/admin")
    case "teacher":
      redirect("/teacher")
    case "student":
      redirect("/student")
    case "parent":
      redirect("/parent")
  }
}

export async function signOut() {
  await deleteSession()
  // Don't redirect here - let the client handle it
}

export async function signUp(
  email: string,
  password: string,
  role: "student" | "parent",
  firstName: string,
  lastName: string,
) {
  // TODO: Integrate with Supabase auth
  // For now, mock registration

  const mockUser: User = {
    id: Math.random().toString(36).substring(7),
    email,
    role,
    firstName,
    lastName,
    createdAt: new Date(),
    updatedAt: new Date(),
  }

  await createSession(mockUser)

  redirect(role === "student" ? "/student" : "/parent")
}
