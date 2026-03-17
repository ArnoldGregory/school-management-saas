import { Card, CardContent } from "@/components/ui/card"
import { DollarSign, TrendingUp, Clock, CheckCircle2 } from "lucide-react"

const stats = [
  {
    label: "Total Revenue",
    value: "$124,500",
    change: "+12.5%",
    icon: DollarSign,
    color: "text-success",
    bgColor: "bg-success/10",
  },
  {
    label: "Collected This Month",
    value: "$45,200",
    change: "+8.2%",
    icon: TrendingUp,
    color: "text-success",
    bgColor: "bg-success/10",
  },
  {
    label: "Pending Payments",
    value: "$12,800",
    count: "32 invoices",
    icon: Clock,
    color: "text-warning",
    bgColor: "bg-warning/10",
  },
  {
    label: "Collection Rate",
    value: "94.5%",
    change: "+2.1%",
    icon: CheckCircle2,
    color: "text-success",
    bgColor: "bg-success/10",
  },
]

export function PaymentStats() {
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
                {stat.count && <p className="text-sm text-muted-foreground mt-1">{stat.count}</p>}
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
