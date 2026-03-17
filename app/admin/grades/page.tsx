import { Button } from "@/components/ui/button"
import { GradesTable } from "@/components/admin/grades-table"
import { GradeStats } from "@/components/admin/grade-stats"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Label } from "@/components/ui/label"
import { Plus } from "lucide-react"
import Link from "next/link"

export default function GradesPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Grades</h1>
          <p className="text-muted-foreground mt-1">Manage student grades and assessments</p>
        </div>
        <Link href="/admin/grades/add">
          <Button>
            <Plus className="w-4 h-4 mr-2" />
            Add Grades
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
          <Label htmlFor="term" className="text-sm">
            Term
          </Label>
          <Select defaultValue="current">
            <SelectTrigger id="term" className="w-[180px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="current">Current Term</SelectItem>
              <SelectItem value="term1">Term 1</SelectItem>
              <SelectItem value="term2">Term 2</SelectItem>
              <SelectItem value="term3">Term 3</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <GradeStats />
      <GradesTable />
    </div>
  )
}
