import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Button } from "@/components/ui/button"
import { Eye } from "lucide-react"
import Link from "next/link"

const children = [
  {
    id: "1",
    name: "Emma Johnson",
    grade: "10th Grade",
    section: "A",
    averageGrade: 88,
    attendance: 97,
    recentGrades: [
      { subject: "Mathematics", grade: "A", score: 92 },
      { subject: "Physics", grade: "B", score: 85 },
      { subject: "English", grade: "A", score: 90 },
    ],
  },
  {
    id: "2",
    name: "Oliver Johnson",
    grade: "8th Grade",
    section: "B",
    averageGrade: 85,
    attendance: 95,
    recentGrades: [
      { subject: "History", grade: "A", score: 88 },
      { subject: "Biology", grade: "B", score: 82 },
      { subject: "Art", grade: "A", score: 94 },
    ],
  },
]

const gradeColors = {
  A: "bg-success/10 text-success",
  B: "bg-primary/10 text-primary",
  C: "bg-warning/10 text-warning",
}

export function ChildrenOverview() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>My Children</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {children.map((child) => (
          <div key={child.id} className="p-4 border rounded-lg space-y-4">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <Avatar className="w-12 h-12">
                  <AvatarFallback className="bg-primary/10 text-primary">
                    {child.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-semibold">{child.name}</p>
                  <p className="text-sm text-muted-foreground">
                    {child.grade} - Section {child.section}
                  </p>
                </div>
              </div>
              <Link href={`/parent/children/${child.id}`}>
                <Button variant="outline" size="sm">
                  <Eye className="w-4 h-4 mr-2" />
                  View Details
                </Button>
              </Link>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-muted-foreground mb-2">Average Grade</p>
                <div className="flex items-center gap-2">
                  <Progress value={child.averageGrade} className="flex-1" />
                  <span className="text-sm font-medium">{child.averageGrade}%</span>
                </div>
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-2">Attendance</p>
                <div className="flex items-center gap-2">
                  <Progress value={child.attendance} className="flex-1" />
                  <span className="text-sm font-medium">{child.attendance}%</span>
                </div>
              </div>
            </div>

            <div>
              <p className="text-sm font-medium mb-2">Recent Grades</p>
              <div className="flex flex-wrap gap-2">
                {child.recentGrades.map((grade) => (
                  <div key={grade.subject} className="flex items-center gap-2 px-3 py-2 bg-muted rounded-lg">
                    <span className="text-sm">{grade.subject}</span>
                    <Badge variant="secondary" className={gradeColors[grade.grade as keyof typeof gradeColors]}>
                      {grade.grade}
                    </Badge>
                    <span className="text-xs text-muted-foreground">({grade.score}%)</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}
