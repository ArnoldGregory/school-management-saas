import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { CreditCard, Download, DollarSign, Clock, CheckCircle2 } from "lucide-react"
import Link from "next/link"

const paymentStats = [
  {
    label: "Total Paid",
    value: "$5,200",
    icon: CheckCircle2,
    color: "text-success",
    bgColor: "bg-success/10",
  },
  {
    label: "Pending",
    value: "$450",
    icon: Clock,
    color: "text-warning",
    bgColor: "bg-warning/10",
  },
  {
    label: "Next Due",
    value: "Feb 20",
    icon: DollarSign,
    color: "text-primary",
    bgColor: "bg-primary/10",
  },
]

const payments = [
  {
    id: "1",
    invoiceNumber: "INV-2025-001",
    child: "Emma Johnson",
    type: "Tuition Fee",
    amount: 2500,
    status: "completed",
    dueDate: "2025-01-15",
    paidDate: "2025-01-14",
  },
  {
    id: "2",
    invoiceNumber: "INV-2025-002",
    child: "Oliver Johnson",
    type: "Tuition Fee",
    amount: 2200,
    status: "completed",
    dueDate: "2025-01-15",
    paidDate: "2025-01-14",
  },
  {
    id: "3",
    invoiceNumber: "INV-2025-003",
    child: "Emma Johnson",
    type: "Books & Materials",
    amount: 320,
    status: "completed",
    dueDate: "2025-01-20",
    paidDate: "2025-01-18",
  },
  {
    id: "4",
    invoiceNumber: "INV-2025-004",
    child: "Oliver Johnson",
    type: "Activity Fees",
    amount: 180,
    status: "completed",
    dueDate: "2025-01-25",
    paidDate: "2025-01-24",
  },
  {
    id: "5",
    invoiceNumber: "INV-2025-005",
    child: "Emma Johnson",
    type: "Tuition Fee",
    amount: 2500,
    status: "pending",
    dueDate: "2025-02-20",
    paidDate: null,
  },
]

const statusConfig = {
  completed: { label: "Paid", color: "bg-success/10 text-success" },
  pending: { label: "Pending", color: "bg-warning/10 text-warning" },
  failed: { label: "Failed", color: "bg-destructive/10 text-destructive" },
}

export default function ParentPaymentsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Payments</h1>
        <p className="text-muted-foreground mt-1">View and manage payment history</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {paymentStats.map((stat) => (
          <Card key={stat.label}>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">{stat.label}</p>
                  <p className="text-2xl font-bold mt-2">{stat.value}</p>
                </div>
                <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${stat.bgColor}`}>
                  <stat.icon className={`w-6 h-6 ${stat.color}`} />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Payment History</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {payments.map((payment) => (
              <div key={payment.id} className="flex items-center justify-between p-4 border rounded-lg">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <p className="font-semibold">{payment.type}</p>
                    <Badge
                      variant="secondary"
                      className={statusConfig[payment.status as keyof typeof statusConfig].color}
                    >
                      {statusConfig[payment.status as keyof typeof statusConfig].label}
                    </Badge>
                  </div>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <span className="font-mono">{payment.invoiceNumber}</span>
                    <span>•</span>
                    <span>{payment.child}</span>
                    <span>•</span>
                    <span>Due: {new Date(payment.dueDate).toLocaleDateString()}</span>
                    {payment.paidDate && (
                      <>
                        <span>•</span>
                        <span>Paid: {new Date(payment.paidDate).toLocaleDateString()}</span>
                      </>
                    )}
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <p className="text-xl font-bold">${payment.amount.toLocaleString()}</p>
                  <div className="flex gap-2">
                    {payment.status === "pending" && (
                      <Link href={`/parent/payments/${payment.id}/pay`}>
                        <Button size="sm">
                          <CreditCard className="w-4 h-4 mr-2" />
                          Pay Now
                        </Button>
                      </Link>
                    )}
                    <Button variant="outline" size="sm">
                      <Download className="w-4 h-4 mr-2" />
                      Invoice
                    </Button>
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
