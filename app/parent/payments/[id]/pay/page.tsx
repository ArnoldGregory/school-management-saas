import { PaymentForm } from "@/components/parent/payment-form"
import { Card, CardContent } from "@/components/ui/card"
import { ArrowLeft, AlertCircle } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Alert, AlertDescription } from "@/components/ui/alert"

// Mock payment data
const payment = {
  id: "5",
  invoiceNumber: "INV-2025-005",
  child: "Emma Johnson",
  type: "Tuition Fee",
  amount: 2500,
  dueDate: "2025-02-20",
  description: "Spring Term 2025 Tuition Fee",
}

export default function PaymentPage() {
  return (
    <div className="space-y-6 max-w-2xl mx-auto">
      <div>
        <Link href="/parent/payments">
          <Button variant="ghost" size="sm" className="mb-4">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Payments
          </Button>
        </Link>
        <h1 className="text-3xl font-bold">Complete Payment</h1>
        <p className="text-muted-foreground mt-1">Securely pay your invoice using Stripe</p>
      </div>

      <Alert>
        <AlertCircle className="h-4 w-4" />
        <AlertDescription>
          This is a demo payment form. In production, this would connect to Stripe for secure payment processing.
        </AlertDescription>
      </Alert>

      <Card>
        <CardContent className="p-6">
          <div className="space-y-4 pb-6 border-b">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Invoice Number</span>
              <span className="font-mono font-medium">{payment.invoiceNumber}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Student</span>
              <span className="font-medium">{payment.child}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Payment Type</span>
              <span className="font-medium">{payment.type}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Due Date</span>
              <span className="font-medium">{new Date(payment.dueDate).toLocaleDateString()}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Description</span>
              <span className="font-medium">{payment.description}</span>
            </div>
          </div>

          <div className="flex justify-between items-center pt-6">
            <span className="text-lg font-semibold">Total Amount</span>
            <span className="text-3xl font-bold">${payment.amount.toLocaleString()}</span>
          </div>
        </CardContent>
      </Card>

      <PaymentForm amount={payment.amount} invoiceId={payment.id} />
    </div>
  )
}
