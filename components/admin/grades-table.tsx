"use client"

import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Progress } from "@/components/ui/progress"

// Mock data
const grades = [
  {
    id: "1",
    student: "Alice Johnson",
    studentNumber: "STU001",
    assessment: "Midterm Exam",
    subject: "Mathematics",
    score: 95,
    maxScore: 100,
    percentage: 95,
    letterGrade: "A",
    date: "2025-01-25",
  },
  {
    id: "2",
    student: "Bob Smith",
    studentNumber: "STU002",
    assessment: "Midterm Exam",
    subject: "Mathematics",
    score: 82,
    maxScore: 100,
    percentage: 82,
    letterGrade: "B",
    date: "2025-01-25",
  },
  {
    id: "3",
    student: "Carol Williams",
    studentNumber: "STU003",
    assessment: "Midterm Exam",
    subject: "Mathematics",
    score: 78,
    maxScore: 100,
    percentage: 78,
    letterGrade: "C",
    date: "2025-01-25",
  },
  {
    id: "4",
    student: "David Brown",
    studentNumber: "STU004",
    assessment: "Midterm Exam",
    subject: "Mathematics",
    score: 88,
    maxScore: 100,
    percentage: 88,
    letterGrade: "B",
    date: "2025-01-25",
  },
  {
    id: "5",
    student: "Emma Davis",
    studentNumber: "STU005",
    assessment: "Midterm Exam",
    subject: "Mathematics",
    score: 92,
    maxScore: 100,
    percentage: 92,
    letterGrade: "A",
    date: "2025-01-25",
  },
]

const gradeColors = {
  A: "bg-success/10 text-success",
  B: "bg-primary/10 text-primary",
  C: "bg-warning/10 text-warning",
  D: "bg-destructive/10 text-destructive",
  F: "bg-destructive/10 text-destructive",
}

export function GradesTable() {
  return (
    <div className="border rounded-lg">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Student</TableHead>
            <TableHead>Assessment</TableHead>
            <TableHead>Subject</TableHead>
            <TableHead>Score</TableHead>
            <TableHead>Progress</TableHead>
            <TableHead>Grade</TableHead>
            <TableHead>Date</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {grades.map((grade) => (
            <TableRow key={grade.id}>
              <TableCell>
                <div className="flex items-center gap-3">
                  <Avatar className="w-8 h-8">
                    <AvatarFallback className="bg-muted text-xs">
                      {grade.student
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-medium">{grade.student}</p>
                    <p className="text-xs text-muted-foreground font-mono">{grade.studentNumber}</p>
                  </div>
                </div>
              </TableCell>
              <TableCell>{grade.assessment}</TableCell>
              <TableCell>{grade.subject}</TableCell>
              <TableCell className="font-mono">
                {grade.score}/{grade.maxScore}
              </TableCell>
              <TableCell>
                <div className="flex items-center gap-2">
                  <Progress value={grade.percentage} className="w-20" />
                  <span className="text-sm text-muted-foreground">{grade.percentage}%</span>
                </div>
              </TableCell>
              <TableCell>
                <Badge variant="secondary" className={gradeColors[grade.letterGrade as keyof typeof gradeColors]}>
                  {grade.letterGrade}
                </Badge>
              </TableCell>
              <TableCell className="text-sm text-muted-foreground">
                {new Date(grade.date).toLocaleDateString()}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}
