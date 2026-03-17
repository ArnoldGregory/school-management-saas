"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { CheckCircle2, XCircle, Clock } from "lucide-react"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

const classes = [
  { id: "1", name: "Mathematics 101", section: "A", students: 32 },
  { id: "2", name: "Advanced Calculus", section: "B", students: 24 },
  { id: "3", name: "Statistics", section: "A", students: 28 },
]

const students = [
  { id: "1", name: "John Smith", rollNo: "2024001" },
  { id: "2", name: "Emma Johnson", rollNo: "2024002" },
  { id: "3", name: "Michael Brown", rollNo: "2024003" },
  { id: "4", name: "Sarah Davis", rollNo: "2024004" },
  { id: "5", name: "James Wilson", rollNo: "2024005" },
  { id: "6", name: "Emily Taylor", rollNo: "2024006" },
  { id: "7", name: "Daniel Anderson", rollNo: "2024007" },
  { id: "8", name: "Olivia Martinez", rollNo: "2024008" },
]

type AttendanceStatus = "present" | "absent" | "late" | null

export default function TeacherAttendancePage() {
  const [selectedClass, setSelectedClass] = useState<string>("")
  const [selectedDate, setSelectedDate] = useState<string>(new Date().toISOString().split("T")[0])
  const [attendance, setAttendance] = useState<Record<string, AttendanceStatus>>({})

  const handleAttendanceChange = (studentId: string, status: AttendanceStatus) => {
    setAttendance((prev) => ({ ...prev, [studentId]: status }))
  }

  const handleMarkAll = (status: AttendanceStatus) => {
    const newAttendance: Record<string, AttendanceStatus> = {}
    students.forEach((student) => {
      newAttendance[student.id] = status
    })
    setAttendance(newAttendance)
  }

  const handleSubmit = () => {
    console.log("Submitting attendance:", { selectedClass, selectedDate, attendance })
    alert("Attendance marked successfully!")
  }

  const presentCount = Object.values(attendance).filter((s) => s === "present").length
  const absentCount = Object.values(attendance).filter((s) => s === "absent").length
  const lateCount = Object.values(attendance).filter((s) => s === "late").length

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Mark Attendance</h1>
        <p className="text-muted-foreground mt-1">Record student attendance for your classes</p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Present</p>
                <p className="text-2xl font-bold mt-2">{presentCount}</p>
              </div>
              <div className="w-12 h-12 rounded-lg flex items-center justify-center bg-success/10">
                <CheckCircle2 className="w-6 h-6 text-success" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Absent</p>
                <p className="text-2xl font-bold mt-2">{absentCount}</p>
              </div>
              <div className="w-12 h-12 rounded-lg flex items-center justify-center bg-destructive/10">
                <XCircle className="w-6 h-6 text-destructive" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Late</p>
                <p className="text-2xl font-bold mt-2">{lateCount}</p>
              </div>
              <div className="w-12 h-12 rounded-lg flex items-center justify-center bg-warning/10">
                <Clock className="w-6 h-6 text-warning" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Attendance Details</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <label className="text-sm font-medium">Select Class</label>
              <Select value={selectedClass} onValueChange={setSelectedClass}>
                <SelectTrigger>
                  <SelectValue placeholder="Choose a class" />
                </SelectTrigger>
                <SelectContent>
                  {classes.map((cls) => (
                    <SelectItem key={cls.id} value={cls.id}>
                      {cls.name} - Section {cls.section} ({cls.students} students)
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Date</label>
              <input
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
              />
            </div>
          </div>

          {selectedClass && (
            <>
              <div className="flex gap-2">
                <Button variant="outline" size="sm" onClick={() => handleMarkAll("present")}>
                  <CheckCircle2 className="w-4 h-4 mr-2" />
                  Mark All Present
                </Button>
                <Button variant="outline" size="sm" onClick={() => handleMarkAll("absent")}>
                  <XCircle className="w-4 h-4 mr-2" />
                  Mark All Absent
                </Button>
              </div>

              <div className="border rounded-lg">
                <div className="grid grid-cols-4 gap-4 p-4 border-b bg-muted/50 font-medium text-sm">
                  <div>Roll No</div>
                  <div>Student Name</div>
                  <div className="col-span-2">Attendance Status</div>
                </div>
                <div className="divide-y">
                  {students.map((student) => (
                    <div key={student.id} className="grid grid-cols-4 gap-4 p-4 items-center">
                      <div className="text-sm text-muted-foreground">{student.rollNo}</div>
                      <div className="font-medium">{student.name}</div>
                      <div className="col-span-2 flex gap-2">
                        <Button
                          variant={attendance[student.id] === "present" ? "default" : "outline"}
                          size="sm"
                          onClick={() => handleAttendanceChange(student.id, "present")}
                          className={attendance[student.id] === "present" ? "bg-success hover:bg-success/90" : ""}
                        >
                          <CheckCircle2 className="w-4 h-4 mr-1" />
                          Present
                        </Button>
                        <Button
                          variant={attendance[student.id] === "absent" ? "default" : "outline"}
                          size="sm"
                          onClick={() => handleAttendanceChange(student.id, "absent")}
                          className={
                            attendance[student.id] === "absent" ? "bg-destructive hover:bg-destructive/90" : ""
                          }
                        >
                          <XCircle className="w-4 h-4 mr-1" />
                          Absent
                        </Button>
                        <Button
                          variant={attendance[student.id] === "late" ? "default" : "outline"}
                          size="sm"
                          onClick={() => handleAttendanceChange(student.id, "late")}
                          className={attendance[student.id] === "late" ? "bg-warning hover:bg-warning/90" : ""}
                        >
                          <Clock className="w-4 h-4 mr-1" />
                          Late
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex justify-end gap-2">
                <Button variant="outline" onClick={() => setAttendance({})}>
                  Clear All
                </Button>
                <Button onClick={handleSubmit} disabled={Object.keys(attendance).length === 0}>
                  Submit Attendance
                </Button>
              </div>
            </>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
