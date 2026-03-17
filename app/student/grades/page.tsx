import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function StudentGradesPage() {
  const grades = [
    {
      class: "Mathematics 101",
      term: "Term 1",
      assessments: [
        { type: "Quiz 1", score: 85, max: 100, weight: 10, grade: "B+", date: "2024-01-15" },
        { type: "Midterm", score: 92, max: 100, weight: 30, grade: "A", date: "2024-02-10" },
        { type: "Assignment 1", score: 88, max: 100, weight: 15, grade: "B+", date: "2024-02-20" },
      ],
      overall: 89,
      letterGrade: "B+",
    },
    {
      class: "Physics Lab",
      term: "Term 1",
      assessments: [
        { type: "Lab Report 1", score: 95, max: 100, weight: 20, grade: "A", date: "2024-01-20" },
        { type: "Quiz 1", score: 88, max: 100, weight: 10, grade: "B+", date: "2024-02-05" },
        { type: "Midterm", score: 91, max: 100, weight: 30, grade: "A-", date: "2024-02-15" },
      ],
      overall: 92,
      letterGrade: "A-",
    },
  ]

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">My Grades</h1>
        <p className="text-muted-foreground mt-1">View your academic performance</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Overall Performance</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-3">
            <div className="space-y-2">
              <p className="text-sm text-muted-foreground">Current GPA</p>
              <p className="text-3xl font-bold">3.67</p>
            </div>
            <div className="space-y-2">
              <p className="text-sm text-muted-foreground">Total Credits</p>
              <p className="text-3xl font-bold">24</p>
            </div>
            <div className="space-y-2">
              <p className="text-sm text-muted-foreground">Class Rank</p>
              <p className="text-3xl font-bold">12/156</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Tabs defaultValue="current" className="space-y-4">
        <TabsList>
          <TabsTrigger value="current">Current Term</TabsTrigger>
          <TabsTrigger value="term1">Term 1</TabsTrigger>
          <TabsTrigger value="term2">Term 2</TabsTrigger>
        </TabsList>

        <TabsContent value="current" className="space-y-4">
          {grades.map((course, i) => (
            <Card key={i}>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>{course.class}</CardTitle>
                    <p className="text-sm text-muted-foreground mt-1">{course.term}</p>
                  </div>
                  <div className="text-right">
                    <div className="text-3xl font-bold">{course.overall}%</div>
                    <Badge variant={course.letterGrade.startsWith("A") ? "default" : "secondary"}>
                      {course.letterGrade}
                    </Badge>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium">Overall Progress</span>
                      <span className="text-sm text-muted-foreground">{course.overall}%</span>
                    </div>
                    <Progress value={course.overall} />
                  </div>

                  <div className="space-y-3">
                    <h4 className="font-semibold text-sm">Assessments</h4>
                    {course.assessments.map((assessment, j) => (
                      <div key={j} className="flex items-center justify-between p-3 border rounded-lg">
                        <div className="flex-1">
                          <p className="font-medium">{assessment.type}</p>
                          <p className="text-sm text-muted-foreground">{assessment.date}</p>
                        </div>
                        <div className="flex items-center gap-4">
                          <div className="text-right">
                            <p className="font-semibold">
                              {assessment.score}/{assessment.max}
                            </p>
                            <p className="text-xs text-muted-foreground">Weight: {assessment.weight}%</p>
                          </div>
                          <Badge variant={assessment.grade.startsWith("A") ? "default" : "secondary"}>
                            {assessment.grade}
                          </Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </TabsContent>

        <TabsContent value="term1">
          <Card>
            <CardContent className="pt-6">
              <p className="text-center text-muted-foreground">No grades available for Term 1</p>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="term2">
          <Card>
            <CardContent className="pt-6">
              <p className="text-center text-muted-foreground">No grades available for Term 2</p>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
