import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { BookOpen, Users, Calendar, Clock } from "lucide-react"

const classes = [
  {
    id: "1",
    name: "Mathematics 101",
    code: "MATH101",
    teacher: "Prof. Anderson",
    schedule: "Mon, Wed, Fri",
    time: "9:00 AM - 10:30 AM",
    room: "Room 204",
    attendance: 95,
    grade: 88,
    nextClass: "2025-02-03",
  },
  {
    id: "2",
    name: "Physics",
    code: "PHYS201",
    teacher: "Dr. Smith",
    schedule: "Tue, Thu",
    time: "10:30 AM - 12:00 PM",
    room: "Lab 101",
    attendance: 92,
    grade: 85,
    nextClass: "2025-02-04",
  },
  {
    id: "3",
    name: "English Literature",
    code: "ENG301",
    teacher: "Prof. Johnson",
    schedule: "Mon, Wed",
    time: "2:00 PM - 3:30 PM",
    room: "Room 305",
    attendance: 98,
    grade: 90,
    nextClass: "2025-02-03",
  },
  {
    id: "4",
    name: "History",
    code: "HIST201",
    teacher: "Dr. Williams",
    schedule: "Tue, Thu",
    time: "1:00 PM - 2:30 PM",
    room: "Room 208",
    attendance: 96,
    grade: 88,
    nextClass: "2025-02-04",
  },
  {
    id: "5",
    name: "Computer Science",
    code: "CS101",
    teacher: "Prof. Davis",
    schedule: "Wed, Fri",
    time: "3:30 PM - 5:00 PM",
    room: "Lab 203",
    attendance: 94,
    grade: 92,
    nextClass: "2025-02-05",
  },
  {
    id: "6",
    name: "Chemistry",
    code: "CHEM201",
    teacher: "Dr. Brown",
    schedule: "Mon, Fri",
    time: "11:00 AM - 12:30 PM",
    room: "Lab 102",
    attendance: 93,
    grade: 87,
    nextClass: "2025-02-03",
  },
]

export default function StudentClassesPage() {
  const avgAttendance = Math.round(classes.reduce((acc, cls) => acc + cls.attendance, 0) / classes.length)
  const avgGrade = Math.round(classes.reduce((acc, cls) => acc + cls.grade, 0) / classes.length)

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">My Classes</h1>
        <p className="text-muted-foreground mt-1">View all your enrolled classes</p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Total Classes</p>
                <p className="text-2xl font-bold mt-2">{classes.length}</p>
              </div>
              <div className="w-12 h-12 rounded-lg flex items-center justify-center bg-primary/10">
                <BookOpen className="w-6 h-6 text-primary" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Avg Attendance</p>
                <p className="text-2xl font-bold mt-2">{avgAttendance}%</p>
              </div>
              <div className="w-12 h-12 rounded-lg flex items-center justify-center bg-success/10">
                <Users className="w-6 h-6 text-success" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Avg Grade</p>
                <p className="text-2xl font-bold mt-2">{avgGrade}%</p>
              </div>
              <div className="w-12 h-12 rounded-lg flex items-center justify-center bg-warning/10">
                <BookOpen className="w-6 h-6 text-warning" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {classes.map((cls) => (
          <Card key={cls.id}>
            <CardHeader>
              <div className="flex items-start justify-between">
                <div>
                  <CardTitle className="text-lg">{cls.name}</CardTitle>
                  <p className="text-sm text-muted-foreground mt-1">{cls.code}</p>
                </div>
                <Badge
                  variant="secondary"
                  className={
                    cls.grade >= 90
                      ? "bg-success/10 text-success"
                      : cls.grade >= 80
                        ? "bg-primary/10 text-primary"
                        : "bg-warning/10 text-warning"
                  }
                >
                  {cls.grade}%
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm">
                  <Users className="w-4 h-4 text-muted-foreground" />
                  <span>{cls.teacher}</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Calendar className="w-4 h-4 text-muted-foreground" />
                  <span>{cls.schedule}</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Clock className="w-4 h-4 text-muted-foreground" />
                  <span>{cls.time}</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <BookOpen className="w-4 h-4 text-muted-foreground" />
                  <span>{cls.room}</span>
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between text-sm mb-2">
                  <span className="text-muted-foreground">Attendance</span>
                  <span className="font-medium">{cls.attendance}%</span>
                </div>
                <Progress value={cls.attendance} />
              </div>

              <div className="pt-2 border-t">
                <p className="text-xs text-muted-foreground">
                  Next class: {new Date(cls.nextClass).toLocaleDateString()}
                </p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
