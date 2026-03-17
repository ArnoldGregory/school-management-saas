import { GradeEntryForm } from "@/components/admin/grade-entry-form"

export default function TeacherAddGradesPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Enter Grades</h1>
        <p className="text-muted-foreground mt-1">Add grades for your students</p>
      </div>

      <GradeEntryForm />
    </div>
  )
}
