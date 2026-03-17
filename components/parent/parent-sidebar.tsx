"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import {
  GraduationCap,
  LayoutDashboard,
  User,
  Calendar,
  ClipboardCheck,
  BarChart3,
  CreditCard,
  Bell,
} from "lucide-react"

const navigation = [
  { name: "Dashboard", href: "/parent", icon: LayoutDashboard },
  { name: "My Children", href: "/parent/children", icon: User },
  { name: "Schedule", href: "/parent/schedule", icon: Calendar },
  { name: "Attendance", href: "/parent/attendance", icon: ClipboardCheck },
  { name: "Grades", href: "/parent/grades", icon: BarChart3 },
  { name: "Payments", href: "/parent/payments", icon: CreditCard },
  { name: "Announcements", href: "/parent/announcements", icon: Bell },
]

export function ParentSidebar() {
  const pathname = usePathname()

  return (
    <aside className="w-64 bg-card border-r border-border flex flex-col">
      <div className="p-6 border-b border-border">
        <Link href="/parent" className="flex items-center gap-3">
          <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
            <GraduationCap className="w-6 h-6 text-primary-foreground" />
          </div>
          <div>
            <h1 className="font-bold text-lg leading-tight">School MS</h1>
            <p className="text-xs text-muted-foreground">Parent Portal</p>
          </div>
        </Link>
      </div>

      <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
        {navigation.map((item) => {
          const isActive = pathname === item.href
          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors",
                isActive
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:bg-accent hover:text-accent-foreground",
              )}
            >
              <item.icon className="w-5 h-5" />
              {item.name}
            </Link>
          )
        })}
      </nav>
    </aside>
  )
}
