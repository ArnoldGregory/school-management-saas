import { GradeEntryForm } from "@/components/admin/grade-entry-form"

export default function AddGradesPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Add Grades</h1>
        <p className="text-muted-foreground mt-1">Enter grades for students</p>
      </div>

      <GradeEntryForm />
    </div>
  )
}
