import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { BookOpen, Calendar, TrendingUp, Award } from "lucide-react"

const stats = [
  { label: "Current GPA", value: "3.8", icon: Award, color: "text-success", bgColor: "bg-success/10" },
  { label: "Attendance", value: "96%", icon: TrendingUp, color: "text-success", bgColor: "bg-success/10" },
  { label: "Active Classes", value: "6", icon: BookOpen, color: "text-primary", bgColor: "bg-primary/10" },
  { label: "Upcoming Tests", value: "3", icon: Calendar, color: "text-warning", bgColor: "bg-warning/10" },
]

const recentGrades = [
  { subject: "Mathematics", grade: "A", score: 92, color: "bg-success/10 text-success" },
  { subject: "Physics", grade: "B", score: 85, color: "bg-primary/10 text-primary" },
  { subject: "English", grade: "A", score: 90, color: "bg-success/10 text-success" },
  { subject: "History", grade: "B", score: 88, color: "bg-primary/10 text-primary" },
]

export default function StudentDashboard() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <p className="text-muted-foreground mt-1">Your academic overview</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <Card key={stat.label}>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">{stat.label}</p>
                  <p className="text-2xl font-bold mt-2">{stat.value}</p>
                </div>
                <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${stat.bgColor}`}>
                  <stat.icon className={`w-6 h-6 ${stat.color}`} />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Recent Grades</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {recentGrades.map((grade) => (
              <div key={grade.subject} className="flex items-center justify-between">
                <div className="flex-1">
                  <p className="font-medium">{grade.subject}</p>
                  <Progress value={grade.score} className="mt-2" />
                </div>
                <div className="flex items-center gap-4 ml-4">
                  <span className="text-sm text-muted-foreground">{grade.score}%</span>
                  <Badge variant="secondary" className={grade.color}>
                    {grade.grade}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
