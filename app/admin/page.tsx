"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Users,
  Package,
  FileText,
  TrendingUp,
  DollarSign,
  ShoppingCart,
  ArrowUpRight,
  ArrowDownRight,
} from "lucide-react";

const stats = [
  {
    name: "Total Users",
    value: "2,345",
    change: "+12.5%",
    trend: "up",
    icon: Users,
  },
  {
    name: "Total Products",
    value: "16",
    change: "+2",
    trend: "up",
    icon: Package,
  },
  {
    name: "Total Orders",
    value: "1,234",
    change: "+8.2%",
    trend: "up",
    icon: ShoppingCart,
  },
  {
    name: "Revenue",
    value: "₹45,67,890",
    change: "+15.3%",
    trend: "up",
    icon: DollarSign,
  },
];

const recentOrders = [
  {
    id: "ORD-001",
    customer: "Rahul Sharma",
    product: "Oxipure Classic",
    amount: "₹14,999",
    status: "Delivered",
    date: "2026-01-25",
  },
  {
    id: "ORD-002",
    customer: "Priya Patel",
    product: "Aqua Blinz LED",
    amount: "₹17,999",
    status: "Processing",
    date: "2026-01-24",
  },
  {
    id: "ORD-003",
    customer: "Amit Kumar",
    product: "Commercial R.O. Plant",
    amount: "₹45,999",
    status: "Shipped",
    date: "2026-01-24",
  },
  {
    id: "ORD-004",
    customer: "Sneha Gupta",
    product: "Purosis Puro Pink",
    amount: "₹22,999",
    status: "Pending",
    date: "2026-01-23",
  },
  {
    id: "ORD-005",
    customer: "Vikram Singh",
    product: "Tejas NEXLin",
    amount: "₹28,999",
    status: "Delivered",
    date: "2026-01-22",
  },
];

const pendingBills = [
  {
    id: "BILL-001",
    customer: "Raj Industries",
    phone: "+91 98765 43210",
    amount: "₹1,25,000",
    dueDate: "2026-01-30",
  },
  {
    id: "BILL-002",
    customer: "Hotel Paradise",
    phone: "+91 98765 43211",
    amount: "₹85,000",
    dueDate: "2026-01-28",
  },
  {
    id: "BILL-003",
    customer: "Green Valley School",
    phone: "+91 98765 43212",
    amount: "₹2,10,000",
    dueDate: "2026-02-05",
  },
];

export default function AdminDashboard() {
  return (
    <div className="space-y-6">
      {/* Page header */}
      <div>
        <h1 className="text-2xl font-serif font-bold text-foreground">Dashboard</h1>
        <p className="text-muted-foreground">Welcome back to your admin panel</p>
      </div>

      {/* Stats grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.name}>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div className="rounded-lg bg-primary/10 p-2">
                  <stat.icon className="h-5 w-5 text-primary" />
                </div>
                <div
                  className={`flex items-center gap-1 text-sm font-medium ${
                    stat.trend === "up" ? "text-green-600" : "text-red-600"
                  }`}
                >
                  {stat.change}
                  {stat.trend === "up" ? (
                    <ArrowUpRight className="h-4 w-4" />
                  ) : (
                    <ArrowDownRight className="h-4 w-4" />
                  )}
                </div>
              </div>
              <div className="mt-4">
                <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                <p className="text-sm text-muted-foreground">{stat.name}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Main content grid */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Recent Orders */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <ShoppingCart className="h-5 w-5" />
              Recent Orders
            </CardTitle>
            <CardDescription>Latest orders from customers</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentOrders.map((order) => (
                <div
                  key={order.id}
                  className="flex items-center justify-between p-3 rounded-lg bg-muted/50"
                >
                  <div className="space-y-1">
                    <p className="text-sm font-medium text-foreground">
                      {order.customer}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {order.product} - {order.id}
                    </p>
                  </div>
                  <div className="text-right space-y-1">
                    <p className="text-sm font-semibold text-foreground">
                      {order.amount}
                    </p>
                    <Badge
                      variant={
                        order.status === "Delivered"
                          ? "default"
                          : order.status === "Shipped"
                          ? "secondary"
                          : order.status === "Processing"
                          ? "outline"
                          : "destructive"
                      }
                      className="text-xs"
                    >
                      {order.status}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Pending Bills */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText className="h-5 w-5" />
              Pending Bills
            </CardTitle>
            <CardDescription>Bills waiting to be sent to customers</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {pendingBills.map((bill) => (
                <div
                  key={bill.id}
                  className="flex items-center justify-between p-3 rounded-lg bg-muted/50"
                >
                  <div className="space-y-1">
                    <p className="text-sm font-medium text-foreground">
                      {bill.customer}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {bill.phone} - Due: {bill.dueDate}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-semibold text-foreground">
                      {bill.amount}
                    </p>
                    <p className="text-xs text-muted-foreground">{bill.id}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick actions */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5" />
            Quick Actions
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-3">
            <a
              href="/admin/bills"
              className="flex items-center gap-3 p-4 rounded-lg border border-border hover:bg-muted/50 transition-colors"
            >
              <FileText className="h-8 w-8 text-primary" />
              <div>
                <p className="font-medium text-foreground">Create Bill</p>
                <p className="text-sm text-muted-foreground">Generate new invoice</p>
              </div>
            </a>
            <a
              href="/admin/users"
              className="flex items-center gap-3 p-4 rounded-lg border border-border hover:bg-muted/50 transition-colors"
            >
              <Users className="h-8 w-8 text-primary" />
              <div>
                <p className="font-medium text-foreground">Manage Users</p>
                <p className="text-sm text-muted-foreground">View all customers</p>
              </div>
            </a>
            <a
              href="/admin/products"
              className="flex items-center gap-3 p-4 rounded-lg border border-border hover:bg-muted/50 transition-colors"
            >
              <Package className="h-8 w-8 text-primary" />
              <div>
                <p className="font-medium text-foreground">Add Product</p>
                <p className="text-sm text-muted-foreground">Add new water purifier</p>
              </div>
            </a>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
