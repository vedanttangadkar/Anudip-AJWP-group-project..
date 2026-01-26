"use client";

import { useState, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Home,
  ChevronRight,
  Bell,
  Download,
  Eye,
  FileText,
  CheckCircle,
  Clock,
  AlertCircle,
  Printer,
} from "lucide-react";

// Mock user data
const userData = {
  name: "Rajesh Kumar",
  email: "rajesh.kumar@example.com",
  phone: "+91 98765 43210",
  avatar: "",
  address: "123, Green Park Extension, New Delhi - 110016",
};

interface BillItem {
  description: string;
  quantity: number;
  rate: number;
  amount: number;
}

interface Bill {
  id: string;
  items: BillItem[];
  subtotal: number;
  tax: number;
  total: number;
  status: "Paid" | "Pending" | "Overdue";
  createdAt: string;
  dueDate: string;
  paidAt?: string;
}

const userBills: Bill[] = [
  {
    id: "BILL-2026-001",
    items: [
      { description: "Oxipure Classic RO", quantity: 1, rate: 14999, amount: 14999 },
      { description: "Installation Charges", quantity: 1, rate: 1500, amount: 1500 },
      { description: "AMC - 1 Year", quantity: 1, rate: 3000, amount: 3000 },
    ],
    subtotal: 19499,
    tax: 3510,
    total: 23009,
    status: "Paid",
    createdAt: "2024-01-15",
    dueDate: "2024-01-25",
    paidAt: "2024-01-20",
  },
  {
    id: "BILL-2026-002",
    items: [
      { description: "Filter Replacement Service", quantity: 1, rate: 2500, amount: 2500 },
      { description: "Sediment Filter", quantity: 2, rate: 350, amount: 700 },
      { description: "Carbon Filter", quantity: 1, rate: 450, amount: 450 },
    ],
    subtotal: 3650,
    tax: 657,
    total: 4307,
    status: "Paid",
    createdAt: "2025-12-10",
    dueDate: "2025-12-20",
    paidAt: "2025-12-15",
  },
  {
    id: "BILL-2026-003",
    items: [
      { description: "Annual Maintenance Service", quantity: 1, rate: 3500, amount: 3500 },
      { description: "RO Membrane Replacement", quantity: 1, rate: 2800, amount: 2800 },
    ],
    subtotal: 6300,
    tax: 1134,
    total: 7434,
    status: "Pending",
    createdAt: "2026-01-20",
    dueDate: "2026-01-30",
  },
];

export default function UserBillsPage() {
  const [selectedBill, setSelectedBill] = useState<Bill | null>(null);
  const printRef = useRef<HTMLDivElement>(null);

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "Paid":
        return <CheckCircle className="h-4 w-4 text-green-500" />;
      case "Pending":
        return <Clock className="h-4 w-4 text-yellow-500" />;
      case "Overdue":
        return <AlertCircle className="h-4 w-4 text-red-500" />;
      default:
        return null;
    }
  };

  const generatePDF = (bill: Bill) => {
    // Create a new window for printing/PDF
    const printWindow = window.open("", "_blank");
    if (!printWindow) return;

    const html = `
      <!DOCTYPE html>
      <html>
        <head>
          <title>Invoice ${bill.id} - Oxipure</title>
          <style>
            * { margin: 0; padding: 0; box-sizing: border-box; }
            body { 
              font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; 
              padding: 40px; 
              color: #333;
              max-width: 800px;
              margin: 0 auto;
            }
            .header { 
              display: flex; 
              justify-content: space-between; 
              align-items: flex-start;
              margin-bottom: 40px; 
              padding-bottom: 20px;
              border-bottom: 2px solid #0d9488;
            }
            .logo { 
              font-size: 28px; 
              font-weight: bold; 
              color: #0d9488;
            }
            .logo-subtitle {
              font-size: 12px;
              color: #666;
              margin-top: 4px;
            }
            .invoice-title { 
              text-align: right; 
            }
            .invoice-title h1 { 
              font-size: 32px; 
              color: #0d9488;
              margin-bottom: 8px;
            }
            .invoice-title p { 
              font-size: 14px; 
              color: #666; 
            }
            .details { 
              display: flex; 
              justify-content: space-between; 
              margin-bottom: 40px; 
            }
            .details-section h3 { 
              font-size: 14px; 
              color: #666; 
              margin-bottom: 8px;
              text-transform: uppercase;
              letter-spacing: 0.5px;
            }
            .details-section p { 
              font-size: 14px; 
              margin: 4px 0; 
            }
            .details-section strong {
              color: #333;
            }
            table { 
              width: 100%; 
              border-collapse: collapse; 
              margin-bottom: 30px; 
            }
            th { 
              background: #f8f9fa; 
              padding: 12px; 
              text-align: left; 
              font-size: 12px;
              text-transform: uppercase;
              letter-spacing: 0.5px;
              color: #666;
              border-bottom: 2px solid #e9ecef;
            }
            td { 
              padding: 12px; 
              border-bottom: 1px solid #e9ecef;
              font-size: 14px;
            }
            .text-right { text-align: right; }
            .totals { 
              width: 300px; 
              margin-left: auto; 
            }
            .totals-row { 
              display: flex; 
              justify-content: space-between; 
              padding: 8px 0;
              font-size: 14px;
            }
            .totals-row.total { 
              border-top: 2px solid #0d9488;
              margin-top: 8px;
              padding-top: 16px;
              font-size: 18px; 
              font-weight: bold;
              color: #0d9488;
            }
            .status {
              display: inline-block;
              padding: 4px 12px;
              border-radius: 20px;
              font-size: 12px;
              font-weight: 600;
            }
            .status-paid { background: #d1fae5; color: #065f46; }
            .status-pending { background: #fef3c7; color: #92400e; }
            .status-overdue { background: #fee2e2; color: #991b1b; }
            .footer {
              margin-top: 60px;
              padding-top: 20px;
              border-top: 1px solid #e9ecef;
              text-align: center;
              color: #666;
              font-size: 12px;
            }
            .footer p {
              margin: 4px 0;
            }
            @media print {
              body { padding: 20px; }
              @page { margin: 0.5in; }
            }
          </style>
        </head>
        <body>
          <div class="header">
            <div>
              <div class="logo">OXIPURE</div>
              <div class="logo-subtitle">Premium Water Purification</div>
            </div>
            <div class="invoice-title">
              <h1>INVOICE</h1>
              <p><strong>${bill.id}</strong></p>
            </div>
          </div>
          
          <div class="details">
            <div class="details-section">
              <h3>Bill To</h3>
              <p><strong>${userData.name}</strong></p>
              <p>${userData.email}</p>
              <p>${userData.phone}</p>
              <p>${userData.address}</p>
            </div>
            <div class="details-section" style="text-align: right;">
              <h3>Invoice Details</h3>
              <p><strong>Date:</strong> ${new Date(bill.createdAt).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}</p>
              <p><strong>Due Date:</strong> ${new Date(bill.dueDate).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}</p>
              <p><strong>Status:</strong> <span class="status status-${bill.status.toLowerCase()}">${bill.status}</span></p>
              ${bill.paidAt ? `<p><strong>Paid On:</strong> ${new Date(bill.paidAt).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}</p>` : ""}
            </div>
          </div>
          
          <table>
            <thead>
              <tr>
                <th>Description</th>
                <th class="text-right">Qty</th>
                <th class="text-right">Rate</th>
                <th class="text-right">Amount</th>
              </tr>
            </thead>
            <tbody>
              ${bill.items.map((item) => `
                <tr>
                  <td>${item.description}</td>
                  <td class="text-right">${item.quantity}</td>
                  <td class="text-right">₹${item.rate.toLocaleString()}</td>
                  <td class="text-right">₹${item.amount.toLocaleString()}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
          
          <div class="totals">
            <div class="totals-row">
              <span>Subtotal</span>
              <span>₹${bill.subtotal.toLocaleString()}</span>
            </div>
            <div class="totals-row">
              <span>GST (18%)</span>
              <span>₹${bill.tax.toLocaleString()}</span>
            </div>
            <div class="totals-row total">
              <span>Total</span>
              <span>₹${bill.total.toLocaleString()}</span>
            </div>
          </div>
          
          <div class="footer">
            <p><strong>Oxipure Water Solutions Pvt. Ltd.</strong></p>
            <p>123 Water Street, Pure City, India - 400001</p>
            <p>Email: info@oxipure.com | Phone: +91 98765 43210</p>
            <p style="margin-top: 16px;">Thank you for choosing Oxipure!</p>
          </div>
          
          <script>
            window.onload = function() {
              window.print();
            }
          </script>
        </body>
      </html>
    `;

    printWindow.document.write(html);
    printWindow.document.close();
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-card/80 backdrop-blur-md border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link href="/" className="flex items-center gap-2">
              <Image
                src="/logo.png"
                alt="Oxipure Logo"
                width={120}
                height={40}
                className="h-10 w-auto"
              />
            </Link>
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="icon" className="relative">
                <Bell className="h-5 w-5" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-primary rounded-full" />
              </Button>
              <Avatar className="h-9 w-9">
                <AvatarImage src={userData.avatar || "/placeholder.svg"} />
                <AvatarFallback className="bg-primary text-primary-foreground">
                  {userData.name.split(" ").map((n) => n[0]).join("")}
                </AvatarFallback>
              </Avatar>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-muted-foreground mb-6">
          <Link href="/" className="hover:text-foreground transition-colors">
            <Home className="h-4 w-4" />
          </Link>
          <ChevronRight className="h-4 w-4" />
          <Link href="/profile" className="hover:text-foreground transition-colors">
            Profile
          </Link>
          <ChevronRight className="h-4 w-4" />
          <span className="text-foreground">My Bills</span>
        </nav>

        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-2xl font-serif font-bold text-foreground">My Bills & Invoices</h1>
          <p className="text-muted-foreground">View and download your purchase invoices</p>
        </div>

        {/* Summary Cards */}
        <div className="grid gap-4 md:grid-cols-3 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                <div className="rounded-lg bg-green-100 p-3">
                  <CheckCircle className="h-6 w-6 text-green-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground">
                    ₹{userBills.filter((b) => b.status === "Paid").reduce((s, b) => s + b.total, 0).toLocaleString()}
                  </p>
                  <p className="text-sm text-muted-foreground">Total Paid</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                <div className="rounded-lg bg-yellow-100 p-3">
                  <Clock className="h-6 w-6 text-yellow-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground">
                    ₹{userBills.filter((b) => b.status === "Pending").reduce((s, b) => s + b.total, 0).toLocaleString()}
                  </p>
                  <p className="text-sm text-muted-foreground">Pending Payment</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                <div className="rounded-lg bg-primary/10 p-3">
                  <FileText className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground">{userBills.length}</p>
                  <p className="text-sm text-muted-foreground">Total Invoices</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Bills List */}
        <Card>
          <CardHeader>
            <CardTitle className="font-serif">All Invoices</CardTitle>
            <CardDescription>Click on any invoice to view details or download as PDF</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {userBills.map((bill) => (
                <div
                  key={bill.id}
                  className="flex flex-col sm:flex-row sm:items-center justify-between p-4 rounded-lg border border-border hover:bg-muted/50 transition-colors"
                >
                  <div className="flex items-center gap-4 mb-4 sm:mb-0">
                    <div className="rounded-lg bg-muted p-3">
                      <FileText className="h-6 w-6 text-muted-foreground" />
                    </div>
                    <div>
                      <p className="font-semibold text-foreground">{bill.id}</p>
                      <p className="text-sm text-muted-foreground">
                        {new Date(bill.createdAt).toLocaleDateString("en-IN", {
                          day: "numeric",
                          month: "short",
                          year: "numeric",
                        })}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="text-right mr-4">
                      <p className="font-semibold text-foreground">₹{bill.total.toLocaleString()}</p>
                      <Badge
                        variant={
                          bill.status === "Paid"
                            ? "default"
                            : bill.status === "Pending"
                            ? "secondary"
                            : "destructive"
                        }
                        className={`flex items-center gap-1 w-fit ml-auto ${
                          bill.status === "Paid" ? "bg-green-100 text-green-700" : ""
                        }`}
                      >
                        {getStatusIcon(bill.status)}
                        {bill.status}
                      </Badge>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => setSelectedBill(bill)}
                        title="View Details"
                      >
                        <Eye className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => generatePDF(bill)}
                        title="Download PDF"
                      >
                        <Download className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Bill Details Modal */}
      <Dialog open={!!selectedBill} onOpenChange={() => setSelectedBill(null)}>
        <DialogContent className="max-w-2xl">
          {selectedBill && (
            <>
              <DialogHeader>
                <DialogTitle className="flex items-center gap-2">
                  <FileText className="h-5 w-5" />
                  {selectedBill.id}
                </DialogTitle>
                <DialogDescription>Invoice details</DialogDescription>
              </DialogHeader>
              <div ref={printRef} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-muted-foreground">Invoice Date</p>
                    <p className="font-medium">
                      {new Date(selectedBill.createdAt).toLocaleDateString("en-IN", {
                        day: "numeric",
                        month: "long",
                        year: "numeric",
                      })}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Due Date</p>
                    <p className="font-medium">
                      {new Date(selectedBill.dueDate).toLocaleDateString("en-IN", {
                        day: "numeric",
                        month: "long",
                        year: "numeric",
                      })}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Status</p>
                    <Badge
                      variant={
                        selectedBill.status === "Paid"
                          ? "default"
                          : selectedBill.status === "Pending"
                          ? "secondary"
                          : "destructive"
                      }
                      className={`flex items-center gap-1 w-fit ${
                        selectedBill.status === "Paid" ? "bg-green-100 text-green-700" : ""
                      }`}
                    >
                      {getStatusIcon(selectedBill.status)}
                      {selectedBill.status}
                    </Badge>
                  </div>
                  {selectedBill.paidAt && (
                    <div>
                      <p className="text-sm text-muted-foreground">Paid On</p>
                      <p className="font-medium">
                        {new Date(selectedBill.paidAt).toLocaleDateString("en-IN", {
                          day: "numeric",
                          month: "long",
                          year: "numeric",
                        })}
                      </p>
                    </div>
                  )}
                </div>
                <div className="border rounded-lg overflow-hidden">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Description</TableHead>
                        <TableHead className="text-right">Qty</TableHead>
                        <TableHead className="text-right">Rate</TableHead>
                        <TableHead className="text-right">Amount</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {selectedBill.items.map((item, index) => (
                        <TableRow key={index}>
                          <TableCell>{item.description}</TableCell>
                          <TableCell className="text-right">{item.quantity}</TableCell>
                          <TableCell className="text-right">₹{item.rate.toLocaleString()}</TableCell>
                          <TableCell className="text-right">₹{item.amount.toLocaleString()}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
                <div className="space-y-2 text-right">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Subtotal</span>
                    <span>₹{selectedBill.subtotal.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">GST (18%)</span>
                    <span>₹{selectedBill.tax.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-lg font-bold border-t pt-2">
                    <span>Total</span>
                    <span className="text-primary">₹{selectedBill.total.toLocaleString()}</span>
                  </div>
                </div>
              </div>
              <div className="flex gap-3 mt-4">
                <Button variant="outline" onClick={() => generatePDF(selectedBill)} className="flex-1">
                  <Printer className="h-4 w-4 mr-2" />
                  Print
                </Button>
                <Button onClick={() => generatePDF(selectedBill)} className="flex-1">
                  <Download className="h-4 w-4 mr-2" />
                  Download PDF
                </Button>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
