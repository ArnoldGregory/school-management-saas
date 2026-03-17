import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { BookOpen, Users, Calendar, Clock, Eye } from "lucide-react"
import Link from "next/link"

const classes = [
  {
    id: "1",
    name: "Mathematics 101",
    code: "MATH101",
    section: "A",
    students: 32,
    schedule: "Mon, Wed, Fri",
    time: "9:00 AM - 10:30 AM",
    room: "Room 204",
    semester: "Spring 2025",
  },
  {
    id: "2",
    name: "Advanced Calculus",
    code: "MATH301",
    section: "B",
    students: 24,
    schedule: "Tue, Thu",
    time: "10:30 AM - 12:00 PM",
    room: "Room 305",
    semester: "Spring 2025",
  },
  {
    id: "3",
    name: "Statistics",
    code: "STAT201",
    section: "A",
    students: 28,
    schedule: "Mon, Wed",
    time: "2:00 PM - 3:30 PM",
    room: "Room 201",
    semester: "Spring 2025",
  },
  {
    id: "4",
    name: "Linear Algebra",
    code: "MATH202",
    section: "C",
    students: 30,
    schedule: "Tue, Thu",
    time: "1:00 PM - 2:30 PM",
    room: "Room 208",
    semester: "Spring 2025",
  },
  {
    id: "5",
    name: "Probability Theory",
    code: "MATH401",
    section: "A",
    students: 20,
    schedule: "Wed, Fri",
    time: "3:30 PM - 5:00 PM",
    room: "Room 310",
    semester: "Spring 2025",
  },
]

export default function TeacherClassesPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">My Classes</h1>
          <p className="text-muted-foreground mt-1">View and manage all your classes</p>
        </div>
        <Badge variant="secondary" className="text-sm">
          {classes.length} Active Classes
        </Badge>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {classes.map((cls) => (
          <Card key={cls.id} className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div>
                  <CardTitle className="text-lg">{cls.name}</CardTitle>
                  <p className="text-sm text-muted-foreground mt-1">
                    {cls.code} - Section {cls.section}
                  </p>
                </div>
                <Badge variant="outline">{cls.semester}</Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm">
                  <Users className="w-4 h-4 text-muted-foreground" />
                  <span>{cls.students} Students</span>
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

              <Link href={`/teacher/classes/${cls.id}`} className="block">
                <Button className="w-full bg-transparent" variant="outline">
                  <Eye className="w-4 h-4 mr-2" />
                  View Details
                </Button>
              </Link>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
