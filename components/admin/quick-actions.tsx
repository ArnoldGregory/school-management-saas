import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { UserPlus, UserCheck, BookOpen, Bell } from "lucide-react"
import Link from "next/link"

const actions = [
  {
    title: "Add Student",
    description: "Enroll a new student",
    icon: UserPlus,
    href: "/admin/students/new",
  },
  {
    title: "Add Teacher",
    description: "Register a new teacher",
    icon: UserCheck,
    href: "/admin/teachers/new",
  },
  {
    title: "Create Class",
    description: "Set up a new class",
    icon: BookOpen,
    href: "/admin/classes/new",
  },
  {
    title: "Send Announcement",
    description: "Notify users",
    icon: Bell,
    href: "/admin/announcements/new",
  },
]

export function QuickActions() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Quick Actions</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {actions.map((action) => (
            <Link key={action.title} href={action.href}>
              <Button variant="outline" className="w-full justify-start gap-3 h-auto py-3 bg-transparent">
                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <action.icon className="w-5 h-5 text-primary" />
                </div>
                <div className="text-left">
                  <p className="font-medium text-sm">{action.title}</p>
                  <p className="text-xs text-muted-foreground">{action.description}</p>
                </div>
              </Button>
            </Link>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
