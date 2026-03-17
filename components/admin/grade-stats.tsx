import { Card, CardContent } from "@/components/ui/card"
import { TrendingUp, Award, Target, BarChart3 } from "lucide-react"

const stats = [
  {
    label: "Class Average",
    value: "85.4%",
    change: "+2.3%",
    icon: BarChart3,
    color: "text-primary",
    bgColor: "bg-primary/10",
  },
  {
    label: "Highest Score",
    value: "98%",
    student: "Alice Johnson",
    icon: Award,
    color: "text-success",
    bgColor: "bg-success/10",
  },
  {
    label: "Pass Rate",
    value: "94.2%",
    change: "+1.5%",
    icon: Target,
    color: "text-success",
    bgColor: "bg-success/10",
  },
  {
    label: "Improvement",
    value: "+3.8%",
    description: "vs last term",
    icon: TrendingUp,
    color: "text-success",
    bgColor: "bg-success/10",
  },
]

export function GradeStats() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat) => (
        <Card key={stat.label}>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">{stat.label}</p>
                <p className="text-2xl font-bold mt-2">{stat.value}</p>
                {stat.change && <p className="text-sm text-success mt-1">{stat.change} from last term</p>}
                {stat.student && <p className="text-sm text-muted-foreground mt-1">{stat.student}</p>}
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
