import { StudentForm } from "@/components/admin/student-form"
import { ArrowLeft } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function NewStudentPage() {
  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <Link href="/admin/students">
          <Button variant="ghost" size="sm" className="mb-4">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Students
          </Button>
        </Link>
        <h1 className="text-3xl font-bold">Add New Student</h1>
        <p className="text-muted-foreground mt-1">Enroll a new student in the system</p>
      </div>

      <StudentForm />
    </div>
  )
}
