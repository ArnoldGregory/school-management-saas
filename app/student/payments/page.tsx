import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Download, CreditCard } from "lucide-react"
import Link from "next/link"

export default function StudentPaymentsPage() {
  const payments = [
    {
      id: "INV-2024-001",
      description: "Tuition Fee - Term 1",
      amount: 5000,
      dueDate: "2024-03-01",
      status: "paid",
      paidDate: "2024-02-28",
    },
    {
      id: "INV-2024-002",
      description: "Lab Fees - Physics",
      amount: 250,
      dueDate: "2024-03-15",
      status: "pending",
    },
    {
      id: "INV-2024-003",
      description: "Library Fees",
      amount: 100,
      dueDate: "2024-03-20",
      status: "pending",
    },
  ]

  const totalPending = payments.filter((p) => p.status === "pending").reduce((sum, p) => sum + p.amount, 0)

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Payments</h1>
        <p className="text-muted-foreground mt-1">View and manage your payments</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Payment Summary</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-3">
            <div className="space-y-2">
              <p className="text-sm text-muted-foreground">Total Pending</p>
              <p className="text-3xl font-bold text-orange-600">${totalPending.toLocaleString()}</p>
            </div>
            <div className="space-y-2">
              <p className="text-sm text-muted-foreground">Paid This Term</p>
              <p className="text-3xl font-bold text-green-600">$5,000</p>
            </div>
            <div className="space-y-2">
              <p className="text-sm text-muted-foreground">Next Due Date</p>
              <p className="text-3xl font-bold">Mar 15</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Payment History</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {payments.map((payment) => (
              <div key={payment.id} className="flex items-center justify-between p-4 border rounded-lg">
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <h3 className="font-semibold">{payment.description}</h3>
                    <Badge variant={payment.status === "paid" ? "default" : "secondary"}>
                      {payment.status === "paid" ? "Paid" : "Pending"}
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground mt-1">
                    Invoice: {payment.id} • Due: {payment.dueDate}
                    {payment.paidDate && ` • Paid: ${payment.paidDate}`}
                  </p>
                </div>
                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <p className="text-xl font-bold">${payment.amount.toLocaleString()}</p>
                  </div>
                  <div className="flex gap-2">
                    {payment.status === "pending" ? (
                      <Link href={`/student/payments/${payment.id}/pay`}>
                        <Button size="sm">
                          <CreditCard className="w-4 h-4 mr-2" />
                          Pay Now
                        </Button>
                      </Link>
                    ) : (
                      <Button size="sm" variant="outline">
                        <Download className="w-4 h-4 mr-2" />
                        Receipt
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
