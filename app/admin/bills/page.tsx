"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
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
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import {
  Plus,
  Search,
  Send,
  Download,
  Eye,
  Phone,
  FileText,
  CheckCircle,
  Clock,
  AlertCircle,
} from "lucide-react";

interface BillItem {
  description: string;
  quantity: number;
  rate: number;
  amount: number;
}

interface Bill {
  id: string;
  customerName: string;
  customerPhone: string;
  customerEmail: string;
  customerAddress: string;
  items: BillItem[];
  subtotal: number;
  tax: number;
  total: number;
  status: "Paid" | "Pending" | "Overdue";
  createdAt: string;
  dueDate: string;
}

const initialBills: Bill[] = [
  {
    id: "BILL-2026-001",
    customerName: "Raj Industries",
    customerPhone: "+91 98765 43210",
    customerEmail: "raj@industries.com",
    customerAddress: "123 Industrial Area, Mumbai",
    items: [
      { description: "Commercial R.O. Plant - 50 LPH", quantity: 2, rate: 45999, amount: 91998 },
      { description: "Installation Charges", quantity: 2, rate: 5000, amount: 10000 },
      { description: "AMC - 1 Year", quantity: 2, rate: 8000, amount: 16000 },
    ],
    subtotal: 117998,
    tax: 21239,
    total: 139237,
    status: "Pending",
    createdAt: "2026-01-20",
    dueDate: "2026-01-30",
  },
  {
    id: "BILL-2026-002",
    customerName: "Hotel Paradise",
    customerPhone: "+91 98765 43211",
    customerEmail: "info@hotelparadise.com",
    customerAddress: "456 Beach Road, Goa",
    items: [
      { description: "Tejas NEXLin", quantity: 3, rate: 28999, amount: 86997 },
      { description: "Installation Charges", quantity: 3, rate: 2500, amount: 7500 },
    ],
    subtotal: 94497,
    tax: 17009,
    total: 111506,
    status: "Paid",
    createdAt: "2026-01-15",
    dueDate: "2026-01-25",
  },
  {
    id: "BILL-2026-003",
    customerName: "Green Valley School",
    customerPhone: "+91 98765 43212",
    customerEmail: "admin@greenvalley.edu",
    customerAddress: "789 Education Lane, Delhi",
    items: [
      { description: "Commercial R.O. Plant - 100 LPH", quantity: 1, rate: 85000, amount: 85000 },
      { description: "Purosis Premium Silver", quantity: 5, rate: 24999, amount: 124995 },
      { description: "Installation & Training", quantity: 1, rate: 15000, amount: 15000 },
    ],
    subtotal: 224995,
    tax: 40499,
    total: 265494,
    status: "Overdue",
    createdAt: "2026-01-05",
    dueDate: "2026-01-15",
  },
];

const products = [
  { name: "Oxipure Classic", price: 14999 },
  { name: "Aqua Nine N302", price: 16999 },
  { name: "Aqua 2090", price: 19999 },
  { name: "Aqua Blinz LED", price: 17999 },
  { name: "Aqua Mars Black", price: 19999 },
  { name: "Purosis Premium Silver", price: 24999 },
  { name: "Tejas NEXLin", price: 28999 },
  { name: "Commercial R.O. Plant - 50 LPH", price: 45999 },
  { name: "Installation Charges", price: 2500 },
  { name: "AMC - 1 Year", price: 5000 },
];

export default function AdminBillsPage() {
  const [bills, setBills] = useState<Bill[]>(initialBills);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedBill, setSelectedBill] = useState<Bill | null>(null);
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [isSendOpen, setIsSendOpen] = useState(false);
  const [sendingBill, setSendingBill] = useState<Bill | null>(null);

  // New bill form state
  const [newBill, setNewBill] = useState({
    customerName: "",
    customerPhone: "",
    customerEmail: "",
    customerAddress: "",
    items: [{ description: "", quantity: 1, rate: 0, amount: 0 }] as BillItem[],
    dueDate: "",
  });

  const filteredBills = bills.filter(
    (bill) =>
      bill.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      bill.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      bill.customerPhone.includes(searchTerm)
  );

  const addItem = () => {
    setNewBill({
      ...newBill,
      items: [...newBill.items, { description: "", quantity: 1, rate: 0, amount: 0 }],
    });
  };

  const updateItem = (index: number, field: keyof BillItem, value: string | number) => {
    const updatedItems = [...newBill.items];
    updatedItems[index] = { ...updatedItems[index], [field]: value };
    if (field === "quantity" || field === "rate") {
      updatedItems[index].amount = updatedItems[index].quantity * updatedItems[index].rate;
    }
    setNewBill({ ...newBill, items: updatedItems });
  };

  const removeItem = (index: number) => {
    setNewBill({
      ...newBill,
      items: newBill.items.filter((_, i) => i !== index),
    });
  };

  const calculateTotals = () => {
    const subtotal = newBill.items.reduce((sum, item) => sum + item.amount, 0);
    const tax = subtotal * 0.18; // 18% GST
    const total = subtotal + tax;
    return { subtotal, tax, total };
  };

  const handleCreateBill = () => {
    const { subtotal, tax, total } = calculateTotals();
    const bill: Bill = {
      id: `BILL-2026-${String(bills.length + 1).padStart(3, "0")}`,
      ...newBill,
      subtotal,
      tax,
      total,
      status: "Pending",
      createdAt: new Date().toISOString().split("T")[0],
    };
    setBills([bill, ...bills]);
    setIsCreateOpen(false);
    setNewBill({
      customerName: "",
      customerPhone: "",
      customerEmail: "",
      customerAddress: "",
      items: [{ description: "", quantity: 1, rate: 0, amount: 0 }],
      dueDate: "",
    });
  };

  const handleSendBill = (bill: Bill) => {
    setSendingBill(bill);
    setIsSendOpen(true);
  };

  const confirmSendBill = () => {
    // In production, this would integrate with SMS/WhatsApp API
    alert(`Bill ${sendingBill?.id} sent to ${sendingBill?.customerPhone} via WhatsApp/SMS`);
    setIsSendOpen(false);
    setSendingBill(null);
  };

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

  return (
    <div className="space-y-6">
      {/* Page header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-serif font-bold text-foreground">Bills & Invoices</h1>
          <p className="text-muted-foreground">Manage and send bills to customers</p>
        </div>
        <Dialog open={isCreateOpen} onOpenChange={setIsCreateOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Create Bill
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Create New Bill</DialogTitle>
              <DialogDescription>
                Fill in the details to create a new invoice for the customer
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-6 py-4">
              {/* Customer Details */}
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="customerName">Customer Name</Label>
                  <Input
                    id="customerName"
                    value={newBill.customerName}
                    onChange={(e) => setNewBill({ ...newBill, customerName: e.target.value })}
                    placeholder="Enter customer name"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="customerPhone">Phone Number</Label>
                  <Input
                    id="customerPhone"
                    value={newBill.customerPhone}
                    onChange={(e) => setNewBill({ ...newBill, customerPhone: e.target.value })}
                    placeholder="+91 98765 43210"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="customerEmail">Email</Label>
                  <Input
                    id="customerEmail"
                    type="email"
                    value={newBill.customerEmail}
                    onChange={(e) => setNewBill({ ...newBill, customerEmail: e.target.value })}
                    placeholder="customer@email.com"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="dueDate">Due Date</Label>
                  <Input
                    id="dueDate"
                    type="date"
                    value={newBill.dueDate}
                    onChange={(e) => setNewBill({ ...newBill, dueDate: e.target.value })}
                  />
                </div>
                <div className="col-span-2 space-y-2">
                  <Label htmlFor="customerAddress">Address</Label>
                  <Textarea
                    id="customerAddress"
                    value={newBill.customerAddress}
                    onChange={(e) => setNewBill({ ...newBill, customerAddress: e.target.value })}
                    placeholder="Enter customer address"
                  />
                </div>
              </div>

              {/* Items */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <Label>Bill Items</Label>
                  <Button type="button" variant="outline" size="sm" onClick={addItem}>
                    <Plus className="h-4 w-4 mr-1" />
                    Add Item
                  </Button>
                </div>
                {newBill.items.map((item, index) => (
                  <div key={index} className="grid grid-cols-12 gap-2 items-end">
                    <div className="col-span-5">
                      <Select
                        value={item.description}
                        onValueChange={(value) => {
                          const product = products.find((p) => p.name === value);
                          updateItem(index, "description", value);
                          if (product) {
                            updateItem(index, "rate", product.price);
                          }
                        }}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select product" />
                        </SelectTrigger>
                        <SelectContent>
                          {products.map((product) => (
                            <SelectItem key={product.name} value={product.name}>
                              {product.name} - ₹{product.price.toLocaleString()}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="col-span-2">
                      <Input
                        type="number"
                        min="1"
                        value={item.quantity}
                        onChange={(e) => updateItem(index, "quantity", parseInt(e.target.value) || 1)}
                        placeholder="Qty"
                      />
                    </div>
                    <div className="col-span-2">
                      <Input
                        type="number"
                        value={item.rate}
                        onChange={(e) => updateItem(index, "rate", parseInt(e.target.value) || 0)}
                        placeholder="Rate"
                      />
                    </div>
                    <div className="col-span-2">
                      <Input
                        type="text"
                        value={`₹${item.amount.toLocaleString()}`}
                        readOnly
                        className="bg-muted"
                      />
                    </div>
                    <div className="col-span-1">
                      {newBill.items.length > 1 && (
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          onClick={() => removeItem(index)}
                          className="text-destructive"
                        >
                          X
                        </Button>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Totals */}
              <div className="border-t pt-4 space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span>₹{calculateTotals().subtotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">GST (18%)</span>
                  <span>₹{calculateTotals().tax.toLocaleString()}</span>
                </div>
                <div className="flex justify-between font-bold text-lg">
                  <span>Total</span>
                  <span>₹{calculateTotals().total.toLocaleString()}</span>
                </div>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsCreateOpen(false)}>
                Cancel
              </Button>
              <Button onClick={handleCreateBill}>Create Bill</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      {/* Stats cards */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="rounded-lg bg-green-100 p-3">
                <CheckCircle className="h-6 w-6 text-green-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">
                  ₹{bills.filter((b) => b.status === "Paid").reduce((s, b) => s + b.total, 0).toLocaleString()}
                </p>
                <p className="text-sm text-muted-foreground">Paid Bills</p>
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
                  ₹{bills.filter((b) => b.status === "Pending").reduce((s, b) => s + b.total, 0).toLocaleString()}
                </p>
                <p className="text-sm text-muted-foreground">Pending Bills</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="rounded-lg bg-red-100 p-3">
                <AlertCircle className="h-6 w-6 text-red-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">
                  ₹{bills.filter((b) => b.status === "Overdue").reduce((s, b) => s + b.total, 0).toLocaleString()}
                </p>
                <p className="text-sm text-muted-foreground">Overdue Bills</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Search and filters */}
      <Card>
        <CardHeader>
          <div className="flex flex-col sm:flex-row sm:items-center gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search by name, bill ID, or phone..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-9"
              />
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Bill ID</TableHead>
                <TableHead>Customer</TableHead>
                <TableHead>Phone</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead>Due Date</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredBills.map((bill) => (
                <TableRow key={bill.id}>
                  <TableCell className="font-medium">{bill.id}</TableCell>
                  <TableCell>{bill.customerName}</TableCell>
                  <TableCell>{bill.customerPhone}</TableCell>
                  <TableCell>₹{bill.total.toLocaleString()}</TableCell>
                  <TableCell>{bill.dueDate}</TableCell>
                  <TableCell>
                    <Badge
                      variant={
                        bill.status === "Paid"
                          ? "default"
                          : bill.status === "Pending"
                          ? "secondary"
                          : "destructive"
                      }
                      className="flex items-center gap-1 w-fit"
                    >
                      {getStatusIcon(bill.status)}
                      {bill.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex items-center justify-end gap-2">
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
                        onClick={() => handleSendBill(bill)}
                        title="Send to Customer"
                      >
                        <Send className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="icon" title="Download PDF">
                        <Download className="h-4 w-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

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
                <DialogDescription>Bill details and items</DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-muted-foreground">Customer</p>
                    <p className="font-medium">{selectedBill.customerName}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Phone</p>
                    <p className="font-medium">{selectedBill.customerPhone}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Email</p>
                    <p className="font-medium">{selectedBill.customerEmail}</p>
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
                    >
                      {selectedBill.status}
                    </Badge>
                  </div>
                  <div className="col-span-2">
                    <p className="text-sm text-muted-foreground">Address</p>
                    <p className="font-medium">{selectedBill.customerAddress}</p>
                  </div>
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
                    <span>₹{selectedBill.total.toLocaleString()}</span>
                  </div>
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => handleSendBill(selectedBill)}>
                  <Send className="h-4 w-4 mr-2" />
                  Send to Customer
                </Button>
                <Button>
                  <Download className="h-4 w-4 mr-2" />
                  Download PDF
                </Button>
              </DialogFooter>
            </>
          )}
        </DialogContent>
      </Dialog>

      {/* Send Bill Confirmation Modal */}
      <Dialog open={isSendOpen} onOpenChange={setIsSendOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Send Bill to Customer</DialogTitle>
            <DialogDescription>
              The bill will be sent to the customer via WhatsApp/SMS
            </DialogDescription>
          </DialogHeader>
          {sendingBill && (
            <div className="space-y-4 py-4">
              <div className="flex items-center gap-3 p-4 rounded-lg bg-muted">
                <Phone className="h-8 w-8 text-primary" />
                <div>
                  <p className="font-medium">{sendingBill.customerName}</p>
                  <p className="text-sm text-muted-foreground">{sendingBill.customerPhone}</p>
                </div>
              </div>
              <div className="p-4 rounded-lg border border-border">
                <p className="text-sm text-muted-foreground mb-2">Message Preview:</p>
                <p className="text-sm">
                  Dear {sendingBill.customerName},<br /><br />
                  Your bill {sendingBill.id} of ₹{sendingBill.total.toLocaleString()} is ready.<br />
                  Due Date: {sendingBill.dueDate}<br /><br />
                  Download your bill: [PDF Link]<br /><br />
                  Thank you for choosing Oxipure!
                </p>
              </div>
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsSendOpen(false)}>
              Cancel
            </Button>
            <Button onClick={confirmSendBill}>
              <Send className="h-4 w-4 mr-2" />
              Send via WhatsApp/SMS
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
