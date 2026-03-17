import { Card, CardContent } from "@/components/ui/card"
import { TrendingUp, Calendar, CheckCircle2, DollarSign } from "lucide-react"

const stats = [
  {
    label: "Average Grade",
    value: "87.5%",
    change: "+3.2%",
    icon: TrendingUp,
    color: "text-success",
    bgColor: "bg-success/10",
  },
  {
    label: "Attendance Rate",
    value: "96.8%",
    change: "+1.5%",
    icon: CheckCircle2,
    color: "text-success",
    bgColor: "bg-success/10",
  },
  {
    label: "Upcoming Events",
    value: "5",
    description: "This week",
    icon: Calendar,
    color: "text-primary",
    bgColor: "bg-primary/10",
  },
  {
    label: "Pending Payments",
    value: "$450",
    description: "Due soon",
    icon: DollarSign,
    color: "text-warning",
    bgColor: "bg-warning/10",
  },
]

export function QuickStats() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat) => (
        <Card key={stat.label}>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">{stat.label}</p>
                <p className="text-2xl font-bold mt-2">{stat.value}</p>
                {stat.change && <p className="text-sm text-success mt-1">{stat.change} from last month</p>}
                {stat.description && <p className="text-sm text-muted-foreground mt-1">{stat.description}</p>}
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
