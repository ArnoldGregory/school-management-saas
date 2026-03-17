import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"

export function middleware(request: NextRequest) {
  const session = request.cookies.get("session")
  const { pathname } = request.nextUrl

  // Public routes that don't require authentication
  const publicRoutes = ["/login", "/signup"]
  const isPublicRoute = publicRoutes.some((route) => pathname.startsWith(route))

  // If no session and trying to access protected route, redirect to login
  if (!session && !isPublicRoute && pathname !== "/") {
    return NextResponse.redirect(new URL("/login", request.url))
  }

  // If has session and trying to access login/signup, redirect to appropriate dashboard
  if (session && isPublicRoute) {
    try {
      const sessionData = JSON.parse(session.value)
      const role = sessionData.user.role

      switch (role) {
        case "admin":
          return NextResponse.redirect(new URL("/admin", request.url))
        case "teacher":
          return NextResponse.redirect(new URL("/teacher", request.url))
        case "student":
          return NextResponse.redirect(new URL("/student", request.url))
        case "parent":
          return NextResponse.redirect(new URL("/parent", request.url))
      }
    } catch {
      // Invalid session, continue to login
    }
  }

  // Check if user has correct role for the route they're accessing
  if (session && !isPublicRoute && pathname !== "/") {
    try {
      const sessionData = JSON.parse(session.value)
      const role = sessionData.user.role

      // Define role-based route access
      const roleRoutes: Record<string, string> = {
        admin: "/admin",
        teacher: "/teacher",
        student: "/student",
        parent: "/parent",
      }

      const userDashboard = roleRoutes[role]

      // If user is trying to access a route that doesn't match their role
      if (userDashboard) {
        const isAccessingOwnRoute = pathname.startsWith(userDashboard)
        const isAccessingOtherRoleRoute = Object.values(roleRoutes).some(
          (route) => route !== userDashboard && pathname.startsWith(route),
        )

        // Redirect to their dashboard if trying to access another role's route
        if (isAccessingOtherRoleRoute) {
          return NextResponse.redirect(new URL(userDashboard, request.url))
        }
      }
    } catch {
      // Invalid session, redirect to login
      return NextResponse.redirect(new URL("/login", request.url))
    }
  }

  return NextResponse.next()
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"],
}
