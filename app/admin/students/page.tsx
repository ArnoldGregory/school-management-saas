import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { StudentsTable } from "@/components/admin/students-table"
import { Plus, Search } from "lucide-react"
import Link from "next/link"

export default function StudentsPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Students</h1>
          <p className="text-muted-foreground mt-1">Manage student enrollment and information</p>
        </div>
        <Link href="/admin/students/new">
          <Button>
            <Plus className="w-4 h-4 mr-2" />
            Add Student
          </Button>
        </Link>
      </div>

      <div className="flex items-center gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input placeholder="Search students..." className="pl-9" />
        </div>
      </div>

      <StudentsTable />
    </div>
  )
}
