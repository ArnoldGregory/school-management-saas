import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Calendar, Clock } from "lucide-react"

const events = [
  {
    id: "1",
    title: "Parent-Teacher Meeting",
    date: "2025-02-05",
    time: "3:00 PM",
    type: "meeting",
  },
  {
    id: "2",
    title: "Mathematics Exam",
    date: "2025-02-08",
    time: "9:00 AM",
    type: "exam",
  },
  {
    id: "3",
    title: "Science Fair",
    date: "2025-02-12",
    time: "10:00 AM",
    type: "event",
  },
  {
    id: "4",
    title: "Sports Day",
    date: "2025-02-15",
    time: "8:00 AM",
    type: "event",
  },
  {
    id: "5",
    title: "Tuition Payment Due",
    date: "2025-02-20",
    time: "All Day",
    type: "payment",
  },
]

const typeColors = {
  meeting: "bg-primary/10 text-primary",
  exam: "bg-warning/10 text-warning",
  event: "bg-success/10 text-success",
  payment: "bg-destructive/10 text-destructive",
}

export function UpcomingEvents() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Upcoming Events</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {events.map((event) => (
            <div key={event.id} className="p-3 border rounded-lg space-y-2">
              <div className="flex items-start justify-between gap-2">
                <p className="font-medium text-sm leading-tight">{event.title}</p>
                <Badge variant="secondary" className={`${typeColors[event.type as keyof typeof typeColors]} text-xs`}>
                  {event.type}
                </Badge>
              </div>
              <div className="flex items-center gap-3 text-xs text-muted-foreground">
                <div className="flex items-center gap-1">
                  <Calendar className="w-3 h-3" />
                  {new Date(event.date).toLocaleDateString()}
                </div>
                <div className="flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  {event.time}
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
