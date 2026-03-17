"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Loader2, Plus, X } from "lucide-react"

const daysOfWeek = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"]

interface ScheduleSlot {
  id: string
  day: string
  startTime: string
  endTime: string
  subject: string
}

export function ClassForm() {
  const [isLoading, setIsLoading] = useState(false)
  const [scheduleSlots, setScheduleSlots] = useState<ScheduleSlot[]>([
    { id: "1", day: "", startTime: "", endTime: "", subject: "" },
  ])

  function addScheduleSlot() {
    setScheduleSlots([
      ...scheduleSlots,
      { id: Date.now().toString(), day: "", startTime: "", endTime: "", subject: "" },
    ])
  }

  function removeScheduleSlot(id: string) {
    setScheduleSlots(scheduleSlots.filter((slot) => slot.id !== id))
  }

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
          <CardTitle>Basic Information</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="className">Class Name</Label>
              <Input id="className" placeholder="e.g., Mathematics 101" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="classCode">Class Code</Label>
              <Input id="classCode" placeholder="e.g., MATH101" required />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="grade">Grade</Label>
              <Select required>
                <SelectTrigger id="grade">
                  <SelectValue placeholder="Select grade" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="9">9th Grade</SelectItem>
                  <SelectItem value="10">10th Grade</SelectItem>
                  <SelectItem value="11">11th Grade</SelectItem>
                  <SelectItem value="12">12th Grade</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="section">Section</Label>
              <Input id="section" placeholder="e.g., A" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="academicYear">Academic Year</Label>
              <Input id="academicYear" placeholder="e.g., 2024-2025" required />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="teacher">Assigned Teacher</Label>
              <Select required>
                <SelectTrigger id="teacher">
                  <SelectValue placeholder="Select teacher" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1">Dr. Sarah Mitchell</SelectItem>
                  <SelectItem value="2">Prof. James Anderson</SelectItem>
                  <SelectItem value="3">Ms. Emily Chen</SelectItem>
                  <SelectItem value="4">Mr. Robert Taylor</SelectItem>
                  <SelectItem value="5">Dr. Maria Garcia</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="room">Room</Label>
              <Input id="room" placeholder="e.g., Room 201" />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="capacity">Class Capacity</Label>
            <Input id="capacity" type="number" min="1" placeholder="e.g., 30" required />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Class Schedule</CardTitle>
            <Button type="button" variant="outline" size="sm" onClick={addScheduleSlot}>
              <Plus className="w-4 h-4 mr-2" />
              Add Time Slot
            </Button>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          {scheduleSlots.map((slot, index) => (
            <div key={slot.id} className="flex items-end gap-4 p-4 border rounded-lg">
              <div className="flex-1 grid grid-cols-4 gap-4">
                <div className="space-y-2">
                  <Label htmlFor={`day-${slot.id}`}>Day</Label>
                  <Select required>
                    <SelectTrigger id={`day-${slot.id}`}>
                      <SelectValue placeholder="Select day" />
                    </SelectTrigger>
                    <SelectContent>
                      {daysOfWeek.map((day) => (
                        <SelectItem key={day} value={day.toLowerCase()}>
                          {day}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor={`startTime-${slot.id}`}>Start Time</Label>
                  <Input id={`startTime-${slot.id}`} type="time" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor={`endTime-${slot.id}`}>End Time</Label>
                  <Input id={`endTime-${slot.id}`} type="time" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor={`subject-${slot.id}`}>Subject</Label>
                  <Input id={`subject-${slot.id}`} placeholder="e.g., Algebra" required />
                </div>
              </div>
              {scheduleSlots.length > 1 && (
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  onClick={() => removeScheduleSlot(slot.id)}
                  className="text-destructive hover:text-destructive"
                >
                  <X className="w-4 h-4" />
                </Button>
              )}
            </div>
          ))}
        </CardContent>
      </Card>

      <div className="flex gap-4">
        <Button type="submit" disabled={isLoading}>
          {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
          Create Class
        </Button>
        <Button type="button" variant="outline">
          Cancel
        </Button>
      </div>
    </form>
  )
}
