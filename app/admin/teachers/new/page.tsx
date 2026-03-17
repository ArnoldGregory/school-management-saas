import { TeacherForm } from "@/components/admin/teacher-form"
import { ArrowLeft } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function NewTeacherPage() {
  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <Link href="/admin/teachers">
          <Button variant="ghost" size="sm" className="mb-4">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Teachers
          </Button>
        </Link>
        <h1 className="text-3xl font-bold">Add New Teacher</h1>
        <p className="text-muted-foreground mt-1">Register a new teacher in the system</p>
      </div>

      <TeacherForm />
    </div>
  )
}
