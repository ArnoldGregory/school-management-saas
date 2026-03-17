"use client"

import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { MoreHorizontal, Eye, Edit, Trash2, Users } from "lucide-react"
import Link from "next/link"

// Mock data
const classes = [
  {
    id: "1",
    name: "Mathematics 101",
    code: "MATH101",
    grade: "10th Grade",
    section: "A",
    teacher: "Dr. Sarah Mitchell",
    room: "Room 201",
    capacity: 30,
    enrolled: 28,
    schedule: "Mon, Wed, Fri 9:00 AM",
  },
  {
    id: "2",
    name: "Physics Lab",
    code: "PHYS201",
    grade: "11th Grade",
    section: "B",
    teacher: "Prof. James Anderson",
    room: "Lab 3",
    capacity: 25,
    enrolled: 22,
    schedule: "Tue, Thu 2:00 PM",
  },
  {
    id: "3",
    name: "English Literature",
    code: "ENG301",
    grade: "12th Grade",
    section: "A",
    teacher: "Ms. Emily Chen",
    room: "Room 105",
    capacity: 35,
    enrolled: 35,
    schedule: "Mon, Wed, Fri 11:00 AM",
  },
  {
    id: "4",
    name: "World History",
    code: "HIST201",
    grade: "10th Grade",
    section: "B",
    teacher: "Mr. Robert Taylor",
    room: "Room 302",
    capacity: 30,
    enrolled: 26,
    schedule: "Tue, Thu 10:00 AM",
  },
  {
    id: "5",
    name: "Biology",
    code: "BIO101",
    grade: "9th Grade",
    section: "A",
    teacher: "Dr. Maria Garcia",
    room: "Lab 1",
    capacity: 28,
    enrolled: 24,
    schedule: "Mon, Wed, Fri 1:00 PM",
  },
]

export function ClassesTable() {
  return (
    <div className="border rounded-lg">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Class</TableHead>
            <TableHead>Teacher</TableHead>
            <TableHead>Room</TableHead>
            <TableHead>Schedule</TableHead>
            <TableHead>Enrollment</TableHead>
            <TableHead className="w-[50px]"></TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {classes.map((classItem) => {
            const enrollmentPercentage = (classItem.enrolled / classItem.capacity) * 100
            const isFull = enrollmentPercentage >= 100

            return (
              <TableRow key={classItem.id}>
                <TableCell>
                  <div>
                    <p className="font-medium">{classItem.name}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-xs text-muted-foreground font-mono">{classItem.code}</span>
                      <Badge variant="secondary" className="text-xs">
                        {classItem.grade} - {classItem.section}
                      </Badge>
                    </div>
                  </div>
                </TableCell>
                <TableCell>{classItem.teacher}</TableCell>
                <TableCell className="text-muted-foreground">{classItem.room}</TableCell>
                <TableCell className="text-sm">{classItem.schedule}</TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    <Users className="w-4 h-4 text-muted-foreground" />
                    <span className="text-sm">
                      {classItem.enrolled}/{classItem.capacity}
                    </span>
                    {isFull && (
                      <Badge variant="secondary" className="bg-warning/10 text-warning text-xs">
                        Full
                      </Badge>
                    )}
                  </div>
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
                        <Link href={`/admin/classes/${classItem.id}`}>
                          <Eye className="w-4 h-4 mr-2" />
                          View Details
                        </Link>
                      </DropdownMenuItem>
                      <DropdownMenuItem asChild>
                        <Link href={`/admin/classes/${classItem.id}/edit`}>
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
            )
          })}
        </TableBody>
      </Table>
    </div>
  )
}
