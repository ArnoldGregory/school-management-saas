import { Button } from "@/components/ui/button"
import { AttendanceCalendar } from "@/components/admin/attendance-calendar"
import { AttendanceStats } from "@/components/admin/attendance-stats"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Label } from "@/components/ui/label"
import { Calendar } from "lucide-react"
import Link from "next/link"

export default function AttendancePage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Attendance</h1>
          <p className="text-muted-foreground mt-1">Track and manage student attendance</p>
        </div>
        <Link href="/admin/attendance/mark">
          <Button>
            <Calendar className="w-4 h-4 mr-2" />
            Mark Attendance
          </Button>
        </Link>
      </div>

      <div className="flex items-center gap-4">
        <div className="space-y-2">
          <Label htmlFor="class" className="text-sm">
            Class
          </Label>
          <Select defaultValue="all">
            <SelectTrigger id="class" className="w-[200px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Classes</SelectItem>
              <SelectItem value="1">Mathematics 101</SelectItem>
              <SelectItem value="2">Physics Lab</SelectItem>
              <SelectItem value="3">English Literature</SelectItem>
              <SelectItem value="4">World History</SelectItem>
              <SelectItem value="5">Biology</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-2">
          <Label htmlFor="date" className="text-sm">
            Date
          </Label>
          <Select defaultValue="today">
            <SelectTrigger id="date" className="w-[180px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="today">Today</SelectItem>
              <SelectItem value="yesterday">Yesterday</SelectItem>
              <SelectItem value="week">This Week</SelectItem>
              <SelectItem value="month">This Month</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <AttendanceStats />
      <AttendanceCalendar />
    </div>
  )
}
