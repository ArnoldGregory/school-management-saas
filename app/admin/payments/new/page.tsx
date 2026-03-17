import { InvoiceCreationForm } from "@/components/admin/invoice-creation-form"

export default function CreateInvoicePage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Create Invoice</h1>
        <p className="text-muted-foreground mt-1">Generate a new payment invoice</p>
      </div>

      <InvoiceCreationForm />
    </div>
  )
}
