"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Loader2, CheckCircle2, XCircle, Clock, AlertCircle } from "lucide-react"
import { cn } from "@/lib/utils"

// Mock student data
const students = [
  { id: "1", name: "Alice Johnson", studentNumber: "STU001" },
  { id: "2", name: "Bob Smith", studentNumber: "STU002" },
  { id: "3", name: "Carol Williams", studentNumber: "STU003" },
  { id: "4", name: "David Brown", studentNumber: "STU004" },
  { id: "5", name: "Emma Davis", studentNumber: "STU005" },
]

type AttendanceStatus = "present" | "absent" | "late" | "excused"

const statusOptions = [
  { value: "present", label: "Present", icon: CheckCircle2, color: "text-success" },
  { value: "absent", label: "Absent", icon: XCircle, color: "text-destructive" },
  { value: "late", label: "Late", icon: Clock, color: "text-warning" },
  { value: "excused", label: "Excused", icon: AlertCircle, color: "text-primary" },
]

export function MarkAttendanceForm() {
  const [isLoading, setIsLoading] = useState(false)
  const [attendance, setAttendance] = useState<Record<string, AttendanceStatus>>(
    students.reduce((acc, student) => ({ ...acc, [student.id]: "present" }), {}),
  )

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setIsLoading(true)

    // TODO: Implement actual form submission
    await new Promise((resolve) => setTimeout(resolve, 1000))

    setIsLoading(false)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Class Information</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="class">Select Class</Label>
              <Select required>
                <SelectTrigger id="class">
                  <SelectValue placeholder="Select class" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1">Mathematics 101</SelectItem>
                  <SelectItem value="2">Physics Lab</SelectItem>
                  <SelectItem value="3">English Literature</SelectItem>
                  <SelectItem value="4">World History</SelectItem>
                  <SelectItem value="5">Biology</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="date">Date</Label>
              <input
                type="date"
                id="date"
                defaultValue={new Date().toISOString().split("T")[0]}
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                required
              />
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Student Attendance</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {students.map((student) => (
              <div key={student.id} className="flex items-center justify-between p-4 border rounded-lg">
                <div className="flex items-center gap-3">
                  <Avatar className="w-10 h-10">
                    <AvatarFallback className="bg-muted">
                      {student.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-medium">{student.name}</p>
                    <p className="text-sm text-muted-foreground font-mono">{student.studentNumber}</p>
                  </div>
                </div>

                <div className="flex gap-2">
                  {statusOptions.map((option) => {
                    const isSelected = attendance[student.id] === option.value
                    return (
                      <Button
                        key={option.value}
                        type="button"
                        variant={isSelected ? "default" : "outline"}
                        size="sm"
                        onClick={() => setAttendance({ ...attendance, [student.id]: option.value as AttendanceStatus })}
                        className={cn(
                          !isSelected && "hover:bg-accent",
                          isSelected && option.value === "present" && "bg-success hover:bg-success/90",
                          isSelected && option.value === "absent" && "bg-destructive hover:bg-destructive/90",
                          isSelected &&
                            option.value === "late" &&
                            "bg-warning hover:bg-warning/90 text-warning-foreground",
                          isSelected && option.value === "excused" && "bg-primary hover:bg-primary/90",
                        )}
                      >
                        <option.icon className="w-4 h-4 mr-2" />
                        {option.label}
                      </Button>
                    )
                  })}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <div className="flex gap-4">
        <Button type="submit" disabled={isLoading}>
          {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
          Save Attendance
        </Button>
        <Button type="button" variant="outline">
          Cancel
        </Button>
      </div>
    </form>
  )
}
