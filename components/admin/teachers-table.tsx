"use client"

import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { MoreHorizontal, Eye, Edit, Trash2 } from "lucide-react"
import Link from "next/link"

// Mock data
const teachers = [
  {
    id: "1",
    employeeNumber: "TCH001",
    name: "Dr. Sarah Mitchell",
    email: "s.mitchell@school.com",
    department: "Mathematics",
    subjects: ["Algebra", "Calculus"],
    status: "active",
    hireDate: "2020-08-15",
  },
  {
    id: "2",
    employeeNumber: "TCH002",
    name: "Prof. James Anderson",
    email: "j.anderson@school.com",
    department: "Science",
    subjects: ["Physics", "Chemistry"],
    status: "active",
    hireDate: "2019-09-01",
  },
  {
    id: "3",
    employeeNumber: "TCH003",
    name: "Ms. Emily Chen",
    email: "e.chen@school.com",
    department: "English",
    subjects: ["Literature", "Writing"],
    status: "active",
    hireDate: "2021-01-10",
  },
  {
    id: "4",
    employeeNumber: "TCH004",
    name: "Mr. Robert Taylor",
    email: "r.taylor@school.com",
    department: "History",
    subjects: ["World History", "Geography"],
    status: "on_leave",
    hireDate: "2018-08-20",
  },
  {
    id: "5",
    employeeNumber: "TCH005",
    name: "Dr. Maria Garcia",
    email: "m.garcia@school.com",
    department: "Science",
    subjects: ["Biology", "Environmental Science"],
    status: "active",
    hireDate: "2020-01-15",
  },
]

const statusColors = {
  active: "bg-success/10 text-success",
  inactive: "bg-muted text-muted-foreground",
  on_leave: "bg-warning/10 text-warning",
}

export function TeachersTable() {
  return (
    <div className="border rounded-lg">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Teacher</TableHead>
            <TableHead>Employee Number</TableHead>
            <TableHead>Department</TableHead>
            <TableHead>Subjects</TableHead>
            <TableHead>Status</TableHead>
            <TableHead className="w-[50px]"></TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {teachers.map((teacher) => (
            <TableRow key={teacher.id}>
              <TableCell>
                <div className="flex items-center gap-3">
                  <Avatar className="w-10 h-10">
                    <AvatarFallback className="bg-primary/10 text-primary">
                      {teacher.name.split(" ").slice(-1)[0].slice(0, 2).toUpperCase()}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-medium">{teacher.name}</p>
                    <p className="text-sm text-muted-foreground">{teacher.email}</p>
                  </div>
                </div>
              </TableCell>
              <TableCell className="font-mono text-sm">{teacher.employeeNumber}</TableCell>
              <TableCell>{teacher.department}</TableCell>
              <TableCell>
                <div className="flex flex-wrap gap-1">
                  {teacher.subjects.map((subject) => (
                    <Badge key={subject} variant="secondary" className="text-xs">
                      {subject}
                    </Badge>
                  ))}
                </div>
              </TableCell>
              <TableCell>
                <Badge variant="secondary" className={statusColors[teacher.status as keyof typeof statusColors]}>
                  {teacher.status.replace("_", " ")}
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
                      <Link href={`/admin/teachers/${teacher.id}`}>
                        <Eye className="w-4 h-4 mr-2" />
                        View Details
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <Link href={`/admin/teachers/${teacher.id}/edit`}>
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
