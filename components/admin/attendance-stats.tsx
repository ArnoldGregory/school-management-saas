import { Card, CardContent } from "@/components/ui/card"
import { CheckCircle2, XCircle, Clock, AlertCircle } from "lucide-react"

const stats = [
  {
    label: "Present",
    value: "1,150",
    percentage: "93.2%",
    icon: CheckCircle2,
    color: "text-success",
    bgColor: "bg-success/10",
  },
  {
    label: "Absent",
    value: "54",
    percentage: "4.4%",
    icon: XCircle,
    color: "text-destructive",
    bgColor: "bg-destructive/10",
  },
  {
    label: "Late",
    value: "22",
    percentage: "1.8%",
    icon: Clock,
    color: "text-warning",
    bgColor: "bg-warning/10",
  },
  {
    label: "Excused",
    value: "8",
    percentage: "0.6%",
    icon: AlertCircle,
    color: "text-primary",
    bgColor: "bg-primary/10",
  },
]

export function AttendanceStats() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat) => (
        <Card key={stat.label}>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">{stat.label}</p>
                <p className="text-2xl font-bold mt-2">{stat.value}</p>
                <p className="text-sm text-muted-foreground mt-1">{stat.percentage} of total</p>
              </div>
              <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${stat.bgColor}`}>
                <stat.icon className={`w-6 h-6 ${stat.color}`} />
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
