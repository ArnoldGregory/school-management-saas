import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"

const activities = [
  {
    id: 1,
    user: "John Smith",
    initials: "JS",
    action: "enrolled in",
    target: "Mathematics 101",
    time: "2 hours ago",
    type: "enrollment",
  },
  {
    id: 2,
    user: "Sarah Johnson",
    initials: "SJ",
    action: "submitted grades for",
    target: "Physics Lab",
    time: "3 hours ago",
    type: "grade",
  },
  {
    id: 3,
    user: "Mike Davis",
    initials: "MD",
    action: "marked attendance for",
    target: "Chemistry 201",
    time: "5 hours ago",
    type: "attendance",
  },
  {
    id: 4,
    user: "Emily Brown",
    initials: "EB",
    action: "made a payment for",
    target: "Tuition Fee",
    time: "1 day ago",
    type: "payment",
  },
  {
    id: 5,
    user: "David Wilson",
    initials: "DW",
    action: "created new class",
    target: "Biology 301",
    time: "2 days ago",
    type: "class",
  },
]

const typeColors = {
  enrollment: "bg-primary/10 text-primary",
  grade: "bg-success/10 text-success",
  attendance: "bg-warning/10 text-warning",
  payment: "bg-chart-2/10 text-chart-2",
  class: "bg-chart-4/10 text-chart-4",
}

export function RecentActivity() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Activity</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {activities.map((activity) => (
            <div key={activity.id} className="flex items-start gap-4">
              <Avatar className="w-10 h-10">
                <AvatarFallback className="bg-muted text-muted-foreground text-sm">{activity.initials}</AvatarFallback>
              </Avatar>
              <div className="flex-1 min-w-0">
                <p className="text-sm">
                  <span className="font-medium">{activity.user}</span>{" "}
                  <span className="text-muted-foreground">{activity.action}</span>{" "}
                  <span className="font-medium">{activity.target}</span>
                </p>
                <p className="text-xs text-muted-foreground mt-1">{activity.time}</p>
              </div>
              <Badge variant="secondary" className={typeColors[activity.type as keyof typeof typeColors]}>
                {activity.type}
              </Badge>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
