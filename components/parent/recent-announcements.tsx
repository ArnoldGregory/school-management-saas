import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Bell } from "lucide-react"

const announcements = [
  {
    id: "1",
    title: "School Reopening After Winter Break",
    content: "School will reopen on February 1st. Please ensure all students are ready for the new term.",
    date: "2025-01-28",
    priority: "high",
  },
  {
    id: "2",
    title: "Parent-Teacher Conference Schedule",
    content: "Individual parent-teacher conferences will be held from February 5-7. Please book your slot.",
    date: "2025-01-27",
    priority: "medium",
  },
  {
    id: "3",
    title: "Updated COVID-19 Guidelines",
    content: "Please review the updated health and safety guidelines on our website.",
    date: "2025-01-25",
    priority: "high",
  },
]

const priorityColors = {
  high: "bg-destructive/10 text-destructive",
  medium: "bg-warning/10 text-warning",
  low: "bg-muted text-muted-foreground",
}

export function RecentAnnouncements() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Announcements</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {announcements.map((announcement) => (
            <div key={announcement.id} className="p-4 border rounded-lg space-y-2">
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Bell className="w-4 h-4 text-primary" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="font-semibold">{announcement.title}</h4>
                      <Badge
                        variant="secondary"
                        className={`${priorityColors[announcement.priority as keyof typeof priorityColors]} text-xs`}
                      >
                        {announcement.priority}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">{announcement.content}</p>
                    <p className="text-xs text-muted-foreground mt-2">
                      {new Date(announcement.date).toLocaleDateString()}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
