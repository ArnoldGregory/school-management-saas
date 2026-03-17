import { ChildrenOverview } from "@/components/parent/children-overview"
import { UpcomingEvents } from "@/components/parent/upcoming-events"
import { RecentAnnouncements } from "@/components/parent/recent-announcements"
import { QuickStats } from "@/components/parent/quick-stats"

export default function ParentDashboard() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <p className="text-muted-foreground mt-1">Overview of your children's academic progress</p>
      </div>

      <QuickStats />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <ChildrenOverview />
        </div>
        <UpcomingEvents />
      </div>

      <RecentAnnouncements />
    </div>
  )
}
