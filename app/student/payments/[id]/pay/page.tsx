import { PaymentForm } from "@/components/parent/payment-form"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowLeft } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function StudentPaymentPage({ params }: { params: { id: string } }) {
  // Mock invoice data
  const invoice = {
    id: params.id,
    description: "Lab Fees - Physics",
    amount: 250,
    dueDate: "2024-03-15",
    items: [
      { description: "Physics Lab Equipment Fee", amount: 150 },
      { description: "Lab Manual", amount: 50 },
      { description: "Safety Equipment", amount: 50 },
    ],
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Link href="/student/payments">
          <Button variant="ghost" size="icon">
            <ArrowLeft className="w-4 h-4" />
          </Button>
        </Link>
        <div>
          <h1 className="text-3xl font-bold">Payment</h1>
          <p className="text-muted-foreground mt-1">Complete your payment securely</p>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Invoice Details</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <p className="text-sm text-muted-foreground">Invoice Number</p>
              <p className="font-semibold">{invoice.id}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Description</p>
              <p className="font-semibold">{invoice.description}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Due Date</p>
              <p className="font-semibold">{invoice.dueDate}</p>
            </div>

            <div className="pt-4 border-t space-y-2">
              <p className="font-semibold mb-2">Items</p>
              {invoice.items.map((item, i) => (
                <div key={i} className="flex justify-between text-sm">
                  <span>{item.description}</span>
                  <span className="font-medium">${item.amount}</span>
                </div>
              ))}
            </div>

            <div className="pt-4 border-t">
              <div className="flex justify-between items-center">
                <span className="text-lg font-semibold">Total Amount</span>
                <span className="text-2xl font-bold">${invoice.amount}</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <PaymentForm amount={invoice.amount} invoiceId={invoice.id} />
      </div>
    </div>
  )
}
