"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"

// Mock data
const attendanceRecords = [
  {
    id: "1",
    student: "Alice Johnson",
    studentNumber: "STU001",
    class: "Mathematics 101",
    date: "2025-01-30",
    status: "present",
  },
  {
    id: "2",
    student: "Bob Smith",
    studentNumber: "STU002",
    class: "Mathematics 101",
    date: "2025-01-30",
    status: "present",
  },
  {
    id: "3",
    student: "Carol Williams",
    studentNumber: "STU003",
    class: "Mathematics 101",
    date: "2025-01-30",
    status: "late",
  },
  {
    id: "4",
    student: "David Brown",
    studentNumber: "STU004",
    class: "Mathematics 101",
    date: "2025-01-30",
    status: "absent",
  },
  {
    id: "5",
    student: "Emma Davis",
    studentNumber: "STU005",
    class: "Mathematics 101",
    date: "2025-01-30",
    status: "present",
  },
]

const statusConfig = {
  present: { label: "Present", color: "bg-success/10 text-success" },
  absent: { label: "Absent", color: "bg-destructive/10 text-destructive" },
  late: { label: "Late", color: "bg-warning/10 text-warning" },
  excused: { label: "Excused", color: "bg-primary/10 text-primary" },
}

export function AttendanceCalendar() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Attendance Records</CardTitle>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Student</TableHead>
              <TableHead>Student Number</TableHead>
              <TableHead>Class</TableHead>
              <TableHead>Date</TableHead>
              <TableHead>Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {attendanceRecords.map((record) => (
              <TableRow key={record.id}>
                <TableCell>
                  <div className="flex items-center gap-3">
                    <Avatar className="w-8 h-8">
                      <AvatarFallback className="bg-muted text-xs">
                        {record.student
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </AvatarFallback>
                    </Avatar>
                    <span className="font-medium">{record.student}</span>
                  </div>
                </TableCell>
                <TableCell className="font-mono text-sm">{record.studentNumber}</TableCell>
                <TableCell>{record.class}</TableCell>
                <TableCell>{new Date(record.date).toLocaleDateString()}</TableCell>
                <TableCell>
                  <Badge variant="secondary" className={statusConfig[record.status as keyof typeof statusConfig].color}>
                    {statusConfig[record.status as keyof typeof statusConfig].label}
                  </Badge>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  )
}
