"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Calendar, Clock, MapPin } from "lucide-react"

const weekDays = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"]

const schedule = {
  Monday: [
    { time: "9:00 AM - 10:30 AM", class: "Mathematics 101", teacher: "Prof. Anderson", room: "Room 204" },
    { time: "11:00 AM - 12:30 PM", class: "Chemistry", teacher: "Dr. Brown", room: "Lab 102" },
    { time: "2:00 PM - 3:30 PM", class: "English Literature", teacher: "Prof. Johnson", room: "Room 305" },
  ],
  Tuesday: [
    { time: "10:30 AM - 12:00 PM", class: "Physics", teacher: "Dr. Smith", room: "Lab 101" },
    { time: "1:00 PM - 2:30 PM", class: "History", teacher: "Dr. Williams", room: "Room 208" },
  ],
  Wednesday: [
    { time: "9:00 AM - 10:30 AM", class: "Mathematics 101", teacher: "Prof. Anderson", room: "Room 204" },
    { time: "2:00 PM - 3:30 PM", class: "English Literature", teacher: "Prof. Johnson", room: "Room 305" },
    { time: "3:30 PM - 5:00 PM", class: "Computer Science", teacher: "Prof. Davis", room: "Lab 203" },
  ],
  Thursday: [
    { time: "10:30 AM - 12:00 PM", class: "Physics", teacher: "Dr. Smith", room: "Lab 101" },
    { time: "1:00 PM - 2:30 PM", class: "History", teacher: "Dr. Williams", room: "Room 208" },
  ],
  Friday: [
    { time: "9:00 AM - 10:30 AM", class: "Mathematics 101", teacher: "Prof. Anderson", room: "Room 204" },
    { time: "11:00 AM - 12:30 PM", class: "Chemistry", teacher: "Dr. Brown", room: "Lab 102" },
    { time: "3:30 PM - 5:00 PM", class: "Computer Science", teacher: "Prof. Davis", room: "Lab 203" },
  ],
}

export default function StudentSchedulePage() {
  const [selectedDay, setSelectedDay] = useState<string>("Monday")
  const currentSchedule = schedule[selectedDay as keyof typeof schedule] || []

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">My Schedule</h1>
        <p className="text-muted-foreground mt-1">View your weekly class schedule</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Weekly Schedule</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex gap-2 overflow-x-auto pb-2">
            {weekDays.map((day) => (
              <button
                key={day}
                onClick={() => setSelectedDay(day)}
                className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${
                  selectedDay === day
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted text-muted-foreground hover:bg-muted/80"
                }`}
              >
                {day}
              </button>
            ))}
          </div>

          <div className="space-y-3">
            {currentSchedule.length > 0 ? (
              currentSchedule.map((item, index) => (
                <div key={index} className="p-4 border rounded-lg space-y-3">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="font-semibold text-lg">{item.class}</h3>
                      <p className="text-sm text-muted-foreground">{item.teacher}</p>
                    </div>
                    <Badge variant="secondary" className="bg-primary/10 text-primary">
                      Active
                    </Badge>
                  </div>
                  <div className="flex flex-wrap gap-4 text-sm">
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4 text-muted-foreground" />
                      <span>{item.time}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-muted-foreground" />
                      <span>{item.room}</span>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-8 text-muted-foreground">No classes scheduled for this day</div>
            )}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Full Week Overview</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4">
            {weekDays.map((day) => {
              const daySchedule = schedule[day as keyof typeof schedule] || []
              return (
                <div key={day} className="border rounded-lg p-4">
                  <div className="flex items-center gap-2 mb-3">
                    <Calendar className="w-4 h-4 text-primary" />
                    <h3 className="font-semibold">{day}</h3>
                    <Badge variant="outline" className="ml-auto">
                      {daySchedule.length} {daySchedule.length === 1 ? "class" : "classes"}
                    </Badge>
                  </div>
                  <div className="space-y-2">
                    {daySchedule.map((item, index) => (
                      <div key={index} className="flex items-center justify-between text-sm py-2 border-t">
                        <span className="font-medium">{item.class}</span>
                        <span className="text-muted-foreground">{item.time}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
