import { ClassForm } from "@/components/admin/class-form"
import { ArrowLeft } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function NewClassPage() {
  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <Link href="/admin/classes">
          <Button variant="ghost" size="sm" className="mb-4">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Classes
          </Button>
        </Link>
        <h1 className="text-3xl font-bold">Create New Class</h1>
        <p className="text-muted-foreground mt-1">Set up a new class for the academic year</p>
      </div>

      <ClassForm />
    </div>
  )
}
