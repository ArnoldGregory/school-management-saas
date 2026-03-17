import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Eye, Mail, Phone } from "lucide-react"
import Link from "next/link"

const children = [
  {
    id: "1",
    name: "Emma Johnson",
    studentNumber: "STU001",
    grade: "10th Grade",
    section: "A",
    email: "emma.j@school.com",
    phone: "+1 234 567 8901",
    status: "active",
    enrollmentDate: "2023-09-01",
  },
  {
    id: "2",
    name: "Oliver Johnson",
    studentNumber: "STU002",
    grade: "8th Grade",
    section: "B",
    email: "oliver.j@school.com",
    phone: "+1 234 567 8902",
    status: "active",
    enrollmentDate: "2021-09-01",
  },
]

export default function ChildrenPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">My Children</h1>
        <p className="text-muted-foreground mt-1">View and manage your children's information</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {children.map((child) => (
          <Card key={child.id}>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Avatar className="w-12 h-12">
                    <AvatarFallback className="bg-primary/10 text-primary">
                      {child.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <CardTitle className="text-lg">{child.name}</CardTitle>
                    <p className="text-sm text-muted-foreground font-mono">{child.studentNumber}</p>
                  </div>
                </div>
                <Badge variant="secondary" className="bg-success/10 text-success">
                  {child.status}
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-muted-foreground">Grade</p>
                  <p className="font-medium">{child.grade}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Section</p>
                  <p className="font-medium">{child.section}</p>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm">
                  <Mail className="w-4 h-4 text-muted-foreground" />
                  <span>{child.email}</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Phone className="w-4 h-4 text-muted-foreground" />
                  <span>{child.phone}</span>
                </div>
              </div>

              <div>
                <p className="text-sm text-muted-foreground">Enrolled Since</p>
                <p className="font-medium">{new Date(child.enrollmentDate).toLocaleDateString()}</p>
              </div>

              <Link href={`/parent/children/${child.id}`}>
                <Button className="w-full">
                  <Eye className="w-4 h-4 mr-2" />
                  View Full Profile
                </Button>
              </Link>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
