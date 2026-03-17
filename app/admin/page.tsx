import { StatsCard } from "@/components/admin/stats-card"
import { RecentActivity } from "@/components/admin/recent-activity"
import { QuickActions } from "@/components/admin/quick-actions"
import { AttendanceChart } from "@/components/admin/attendance-chart"
import { EnrollmentChart } from "@/components/admin/enrollment-chart"
import { Users, UserCheck, BookOpen, TrendingUp } from "lucide-react"

export default function AdminDashboard() {
  // Mock data - will be replaced with real data from database
  const stats = [
    {
      title: "Total Students",
      value: "1,234",
      change: "+12%",
      trend: "up" as const,
      icon: Users,
    },
    {
      title: "Total Teachers",
      value: "87",
      change: "+3%",
      trend: "up" as const,
      icon: UserCheck,
    },
    {
      title: "Active Classes",
      value: "42",
      change: "0%",
      trend: "neutral" as const,
      icon: BookOpen,
    },
    {
      title: "Attendance Rate",
      value: "94.5%",
      change: "+2.1%",
      trend: "up" as const,
      icon: TrendingUp,
    },
  ]

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <p className="text-muted-foreground mt-1">Overview of your school's performance</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <StatsCard key={stat.title} {...stat} />
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <AttendanceChart />
        <EnrollmentChart />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <RecentActivity />
        </div>
        <QuickActions />
      </div>
    </div>
  )
}
