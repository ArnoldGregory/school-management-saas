import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { ClassesTable } from "@/components/admin/classes-table"
import { Plus, Search } from "lucide-react"
import Link from "next/link"

export default function ClassesPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Classes</h1>
          <p className="text-muted-foreground mt-1">Manage classes and course assignments</p>
        </div>
        <Link href="/admin/classes/new">
          <Button>
            <Plus className="w-4 h-4 mr-2" />
            Create Class
          </Button>
        </Link>
      </div>

      <div className="flex items-center gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input placeholder="Search classes..." className="pl-9" />
        </div>
      </div>

      <ClassesTable />
    </div>
  )
}
