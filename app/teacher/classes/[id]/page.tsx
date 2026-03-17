import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import { BookOpen, Users, Calendar, Clock, ArrowLeft } from "lucide-react"
import Link from "next/link"

const classData = {
  id: "1",
  name: "Mathematics 101",
  code: "MATH101",
  section: "A",
  students: 32,
  schedule: "Mon, Wed, Fri",
  time: "9:00 AM - 10:30 AM",
  room: "Room 204",
  semester: "Spring 2025",
  description: "Introduction to fundamental mathematical concepts including algebra, geometry, and basic calculus.",
}

const students = [
  { id: "1", name: "John Smith", rollNo: "2024001", email: "john@school.com", attendance: 95, grade: 88 },
  { id: "2", name: "Emma Johnson", rollNo: "2024002", email: "emma@school.com", attendance: 98, grade: 92 },
  { id: "3", name: "Michael Brown", rollNo: "2024003", email: "michael@school.com", attendance: 92, grade: 85 },
  { id: "4", name: "Sarah Davis", rollNo: "2024004", email: "sarah@school.com", attendance: 96, grade: 90 },
  { id: "5", name: "James Wilson", rollNo: "2024005", email: "james@school.com", attendance: 89, grade: 82 },
  { id: "6", name: "Emily Taylor", rollNo: "2024006", email: "emily@school.com", attendance: 94, grade: 88 },
]

const assignments = [
  { id: "1", title: "Algebra Problem Set 1", dueDate: "2025-02-10", submitted: 28, total: 32, status: "active" },
  { id: "2", title: "Geometry Quiz", dueDate: "2025-02-15", submitted: 30, total: 32, status: "active" },
  { id: "3", title: "Calculus Assignment", dueDate: "2025-02-20", submitted: 0, total: 32, status: "upcoming" },
]

export default function TeacherClassDetailPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Link href="/teacher/classes">
          <Button variant="ghost" size="icon">
            <ArrowLeft className="w-5 h-5" />
          </Button>
        </Link>
        <div className="flex-1">
          <h1 className="text-3xl font-bold">{classData.name}</h1>
          <p className="text-muted-foreground mt-1">
            {classData.code} - Section {classData.section}
          </p>
        </div>
        <Badge variant="secondary">{classData.semester}</Badge>
      </div>

      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Total Students</p>
                <p className="text-2xl font-bold mt-2">{classData.students}</p>
              </div>
              <div className="w-12 h-12 rounded-lg flex items-center justify-center bg-primary/10">
                <Users className="w-6 h-6 text-primary" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Avg Attendance</p>
                <p className="text-2xl font-bold mt-2">94%</p>
              </div>
              <div className="w-12 h-12 rounded-lg flex items-center justify-center bg-success/10">
                <Calendar className="w-6 h-6 text-success" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Avg Grade</p>
                <p className="text-2xl font-bold mt-2">87.5%</p>
              </div>
              <div className="w-12 h-12 rounded-lg flex items-center justify-center bg-warning/10">
                <BookOpen className="w-6 h-6 text-warning" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Schedule</p>
                <p className="text-sm font-bold mt-2">{classData.schedule}</p>
                <p className="text-xs text-muted-foreground mt-1">{classData.time}</p>
              </div>
              <div className="w-12 h-12 rounded-lg flex items-center justify-center bg-primary/10">
                <Clock className="w-6 h-6 text-primary" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="students" className="space-y-4">
        <TabsList>
          <TabsTrigger value="students">Students</TabsTrigger>
          <TabsTrigger value="assignments">Assignments</TabsTrigger>
          <TabsTrigger value="details">Class Details</TabsTrigger>
        </TabsList>

        <TabsContent value="students" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Enrolled Students</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="border rounded-lg">
                <div className="grid grid-cols-6 gap-4 p-4 border-b bg-muted/50 font-medium text-sm">
                  <div>Roll No</div>
                  <div className="col-span-2">Student Name</div>
                  <div>Attendance</div>
                  <div>Grade</div>
                  <div>Actions</div>
                </div>
                <div className="divide-y">
                  {students.map((student) => (
                    <div key={student.id} className="grid grid-cols-6 gap-4 p-4 items-center">
                      <div className="text-sm text-muted-foreground">{student.rollNo}</div>
                      <div className="col-span-2 flex items-center gap-3">
                        <Avatar className="w-8 h-8">
                          <AvatarFallback className="bg-primary/10 text-primary text-xs">
                            {student.name
                              .split(" ")
                              .map((n) => n[0])
                              .join("")}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-medium text-sm">{student.name}</p>
                          <p className="text-xs text-muted-foreground">{student.email}</p>
                        </div>
                      </div>
                      <div>
                        <Progress value={student.attendance} className="h-2" />
                        <p className="text-xs text-muted-foreground mt-1">{student.attendance}%</p>
                      </div>
                      <div>
                        <Badge
                          variant="secondary"
                          className={
                            student.grade >= 90
                              ? "bg-success/10 text-success"
                              : student.grade >= 80
                                ? "bg-primary/10 text-primary"
                                : "bg-warning/10 text-warning"
                          }
                        >
                          {student.grade}%
                        </Badge>
                      </div>
                      <div>
                        <Button variant="ghost" size="sm">
                          View
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="assignments" className="space-y-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Assignments</CardTitle>
              <Button size="sm">Create Assignment</Button>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {assignments.map((assignment) => (
                  <div key={assignment.id} className="p-4 border rounded-lg">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <h3 className="font-semibold">{assignment.title}</h3>
                          <Badge
                            variant="secondary"
                            className={
                              assignment.status === "active"
                                ? "bg-success/10 text-success"
                                : "bg-muted text-muted-foreground"
                            }
                          >
                            {assignment.status}
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground mt-1">
                          Due: {new Date(assignment.dueDate).toLocaleDateString()}
                        </p>
                        <div className="mt-3">
                          <div className="flex items-center justify-between text-sm mb-2">
                            <span className="text-muted-foreground">Submissions</span>
                            <span className="font-medium">
                              {assignment.submitted}/{assignment.total}
                            </span>
                          </div>
                          <Progress value={(assignment.submitted / assignment.total) * 100} />
                        </div>
                      </div>
                      <Button variant="outline" size="sm">
                        View Details
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="details" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Class Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Course Code</p>
                  <p className="text-base font-semibold mt-1">{classData.code}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Section</p>
                  <p className="text-base font-semibold mt-1">{classData.section}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Room</p>
                  <p className="text-base font-semibold mt-1">{classData.room}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Semester</p>
                  <p className="text-base font-semibold mt-1">{classData.semester}</p>
                </div>
                <div className="md:col-span-2">
                  <p className="text-sm font-medium text-muted-foreground">Schedule</p>
                  <p className="text-base font-semibold mt-1">
                    {classData.schedule} • {classData.time}
                  </p>
                </div>
                <div className="md:col-span-2">
                  <p className="text-sm font-medium text-muted-foreground">Description</p>
                  <p className="text-base mt-1">{classData.description}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
