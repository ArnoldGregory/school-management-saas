"use client"

import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { MoreHorizontal, Eye, Download, Send } from "lucide-react"

// Mock data
const payments = [
  {
    id: "1",
    invoiceNumber: "INV-2025-001",
    student: "Alice Johnson",
    studentNumber: "STU001",
    type: "tuition",
    amount: 2500,
    status: "completed",
    dueDate: "2025-01-15",
    paidDate: "2025-01-14",
  },
  {
    id: "2",
    invoiceNumber: "INV-2025-002",
    student: "Bob Smith",
    studentNumber: "STU002",
    type: "fees",
    amount: 450,
    status: "pending",
    dueDate: "2025-02-01",
    paidDate: null,
  },
  {
    id: "3",
    invoiceNumber: "INV-2025-003",
    student: "Carol Williams",
    studentNumber: "STU003",
    type: "books",
    amount: 320,
    status: "completed",
    dueDate: "2025-01-20",
    paidDate: "2025-01-18",
  },
  {
    id: "4",
    invoiceNumber: "INV-2025-004",
    student: "David Brown",
    studentNumber: "STU004",
    type: "tuition",
    amount: 2500,
    status: "pending",
    dueDate: "2025-02-05",
    paidDate: null,
  },
  {
    id: "5",
    invoiceNumber: "INV-2025-005",
    student: "Emma Davis",
    studentNumber: "STU005",
    type: "uniform",
    amount: 180,
    status: "failed",
    dueDate: "2025-01-25",
    paidDate: null,
  },
]

const statusConfig = {
  completed: { label: "Completed", color: "bg-success/10 text-success" },
  pending: { label: "Pending", color: "bg-warning/10 text-warning" },
  failed: { label: "Failed", color: "bg-destructive/10 text-destructive" },
  refunded: { label: "Refunded", color: "bg-muted text-muted-foreground" },
}

const typeLabels = {
  tuition: "Tuition",
  fees: "Fees",
  books: "Books",
  uniform: "Uniform",
  transport: "Transport",
  other: "Other",
}

export function PaymentsTable() {
  return (
    <div className="border rounded-lg">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Invoice</TableHead>
            <TableHead>Student</TableHead>
            <TableHead>Type</TableHead>
            <TableHead>Amount</TableHead>
            <TableHead>Due Date</TableHead>
            <TableHead>Status</TableHead>
            <TableHead className="w-[50px]"></TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {payments.map((payment) => (
            <TableRow key={payment.id}>
              <TableCell>
                <div>
                  <p className="font-medium font-mono text-sm">{payment.invoiceNumber}</p>
                  {payment.paidDate && (
                    <p className="text-xs text-muted-foreground">
                      Paid: {new Date(payment.paidDate).toLocaleDateString()}
                    </p>
                  )}
                </div>
              </TableCell>
              <TableCell>
                <div>
                  <p className="font-medium">{payment.student}</p>
                  <p className="text-sm text-muted-foreground font-mono">{payment.studentNumber}</p>
                </div>
              </TableCell>
              <TableCell>
                <Badge variant="secondary" className="text-xs">
                  {typeLabels[payment.type as keyof typeof typeLabels]}
                </Badge>
              </TableCell>
              <TableCell className="font-semibold">${payment.amount.toLocaleString()}</TableCell>
              <TableCell className="text-sm">{new Date(payment.dueDate).toLocaleDateString()}</TableCell>
              <TableCell>
                <Badge variant="secondary" className={statusConfig[payment.status as keyof typeof statusConfig].color}>
                  {statusConfig[payment.status as keyof typeof statusConfig].label}
                </Badge>
              </TableCell>
              <TableCell>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon">
                      <MoreHorizontal className="w-4 h-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem>
                      <Eye className="w-4 h-4 mr-2" />
                      View Details
                    </DropdownMenuItem>
                    <DropdownMenuItem>
                      <Download className="w-4 h-4 mr-2" />
                      Download Invoice
                    </DropdownMenuItem>
                    {payment.status === "pending" && (
                      <DropdownMenuItem>
                        <Send className="w-4 h-4 mr-2" />
                        Send Reminder
                      </DropdownMenuItem>
                    )}
                  </DropdownMenuContent>
                </DropdownMenu>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}
