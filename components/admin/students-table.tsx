"use client"

import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { MoreHorizontal, Eye, Edit, Trash2 } from "lucide-react"
import Link from "next/link"

// Mock data
const students = [
  {
    id: "1",
    studentNumber: "STU001",
    name: "Alice Johnson",
    email: "alice.j@school.com",
    grade: "10th Grade",
    status: "active",
    enrollmentDate: "2024-01-15",
  },
  {
    id: "2",
    studentNumber: "STU002",
    name: "Bob Smith",
    email: "bob.s@school.com",
    grade: "11th Grade",
    status: "active",
    enrollmentDate: "2024-01-15",
  },
  {
    id: "3",
    studentNumber: "STU003",
    name: "Carol Williams",
    email: "carol.w@school.com",
    grade: "9th Grade",
    status: "active",
    enrollmentDate: "2024-01-15",
  },
  {
    id: "4",
    studentNumber: "STU004",
    name: "David Brown",
    email: "david.b@school.com",
    grade: "12th Grade",
    status: "inactive",
    enrollmentDate: "2023-09-01",
  },
  {
    id: "5",
    studentNumber: "STU005",
    name: "Emma Davis",
    email: "emma.d@school.com",
    grade: "10th Grade",
    status: "active",
    enrollmentDate: "2024-01-15",
  },
]

const statusColors = {
  active: "bg-success/10 text-success",
  inactive: "bg-muted text-muted-foreground",
  graduated: "bg-primary/10 text-primary",
  transferred: "bg-warning/10 text-warning",
}

export function StudentsTable() {
  return (
    <div className="border rounded-lg">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Student</TableHead>
            <TableHead>Student Number</TableHead>
            <TableHead>Grade</TableHead>
            <TableHead>Enrollment Date</TableHead>
            <TableHead>Status</TableHead>
            <TableHead className="w-[50px]"></TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {students.map((student) => (
            <TableRow key={student.id}>
              <TableCell>
                <div className="flex items-center gap-3">
                  <Avatar className="w-10 h-10">
                    <AvatarFallback className="bg-primary/10 text-primary">
                      {student.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-medium">{student.name}</p>
                    <p className="text-sm text-muted-foreground">{student.email}</p>
                  </div>
                </div>
              </TableCell>
              <TableCell className="font-mono text-sm">{student.studentNumber}</TableCell>
              <TableCell>{student.grade}</TableCell>
              <TableCell>{new Date(student.enrollmentDate).toLocaleDateString()}</TableCell>
              <TableCell>
                <Badge variant="secondary" className={statusColors[student.status as keyof typeof statusColors]}>
                  {student.status}
                </Badge>
              </TableCell>
              <TableCell>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon">
                      <MoreHorizontal className="w-4 h-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem asChild>
                      <Link href={`/admin/students/${student.id}`}>
                        <Eye className="w-4 h-4 mr-2" />
                        View Details
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <Link href={`/admin/students/${student.id}/edit`}>
                        <Edit className="w-4 h-4 mr-2" />
                        Edit
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem className="text-destructive focus:text-destructive">
                      <Trash2 className="w-4 h-4 mr-2" />
                      Delete
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}
