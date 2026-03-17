import { WeeklySchedule } from "@/components/admin/weekly-schedule"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Label } from "@/components/ui/label"

export default function SchedulePage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Schedule</h1>
          <p className="text-muted-foreground mt-1">View and manage class schedules</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="space-y-2">
            <Label htmlFor="viewType" className="text-sm">
              View
            </Label>
            <Select defaultValue="all">
              <SelectTrigger id="viewType" className="w-[180px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Classes</SelectItem>
                <SelectItem value="grade-9">9th Grade</SelectItem>
                <SelectItem value="grade-10">10th Grade</SelectItem>
                <SelectItem value="grade-11">11th Grade</SelectItem>
                <SelectItem value="grade-12">12th Grade</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      <WeeklySchedule />
    </div>
  )
}
