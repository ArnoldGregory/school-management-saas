import { MarkAttendanceForm } from "@/components/admin/mark-attendance-form"
import { ArrowLeft } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function MarkAttendancePage() {
  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <Link href="/admin/attendance">
          <Button variant="ghost" size="sm" className="mb-4">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Attendance
          </Button>
        </Link>
        <h1 className="text-3xl font-bold">Mark Attendance</h1>
        <p className="text-muted-foreground mt-1">Record student attendance for today</p>
      </div>

      <MarkAttendanceForm />
    </div>
  )
}
