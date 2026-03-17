"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const timeSlots = ["8:00 AM", "9:00 AM", "10:00 AM", "11:00 AM", "12:00 PM", "1:00 PM", "2:00 PM", "3:00 PM", "4:00 PM"]

const daysOfWeek = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"]

// Mock schedule data
const scheduleData = {
  monday: [
    { time: "9:00 AM", class: "Mathematics 101", teacher: "Dr. Mitchell", room: "201", grade: "10th" },
    { time: "11:00 AM", class: "English Literature", teacher: "Ms. Chen", room: "105", grade: "12th" },
    { time: "1:00 PM", class: "Biology", teacher: "Dr. Garcia", room: "Lab 1", grade: "9th" },
  ],
  tuesday: [
    { time: "10:00 AM", class: "World History", teacher: "Mr. Taylor", room: "302", grade: "10th" },
    { time: "2:00 PM", class: "Physics Lab", teacher: "Prof. Anderson", room: "Lab 3", grade: "11th" },
  ],
  wednesday: [
    { time: "9:00 AM", class: "Mathematics 101", teacher: "Dr. Mitchell", room: "201", grade: "10th" },
    { time: "11:00 AM", class: "English Literature", teacher: "Ms. Chen", room: "105", grade: "12th" },
    { time: "1:00 PM", class: "Biology", teacher: "Dr. Garcia", room: "Lab 1", grade: "9th" },
  ],
  thursday: [
    { time: "10:00 AM", class: "World History", teacher: "Mr. Taylor", room: "302", grade: "10th" },
    { time: "2:00 PM", class: "Physics Lab", teacher: "Prof. Anderson", room: "Lab 3", grade: "11th" },
  ],
  friday: [
    { time: "9:00 AM", class: "Mathematics 101", teacher: "Dr. Mitchell", room: "201", grade: "10th" },
    { time: "11:00 AM", class: "English Literature", teacher: "Ms. Chen", room: "105", grade: "12th" },
    { time: "1:00 PM", class: "Biology", teacher: "Dr. Garcia", room: "Lab 1", grade: "9th" },
  ],
}

export function WeeklySchedule() {
  return (
    <div className="border rounded-lg overflow-hidden">
      <div className="grid grid-cols-6 bg-muted/50">
        <div className="p-4 border-r border-b font-semibold">Time</div>
        {daysOfWeek.map((day) => (
          <div key={day} className="p-4 border-r last:border-r-0 border-b font-semibold text-center">
            {day}
          </div>
        ))}
      </div>

      {timeSlots.map((time) => (
        <div key={time} className="grid grid-cols-6 border-b last:border-b-0">
          <div className="p-4 border-r bg-muted/30 font-medium text-sm text-muted-foreground">{time}</div>
          {daysOfWeek.map((day) => {
            const dayKey = day.toLowerCase() as keyof typeof scheduleData
            const classAtTime = scheduleData[dayKey]?.find((c) => c.time === time)

            return (
              <div key={`${day}-${time}`} className="p-2 border-r last:border-r-0">
                {classAtTime && (
                  <Card className="h-full bg-primary/5 border-primary/20 hover:bg-primary/10 transition-colors cursor-pointer">
                    <CardContent className="p-3">
                      <p className="font-semibold text-sm leading-tight">{classAtTime.class}</p>
                      <p className="text-xs text-muted-foreground mt-1">{classAtTime.teacher}</p>
                      <div className="flex items-center gap-2 mt-2">
                        <Badge variant="secondary" className="text-xs">
                          {classAtTime.room}
                        </Badge>
                        <Badge variant="secondary" className="text-xs bg-primary/10 text-primary">
                          {classAtTime.grade}
                        </Badge>
                      </div>
                    </CardContent>
                  </Card>
                )}
              </div>
            )
          })}
        </div>
      ))}
    </div>
  )
}
