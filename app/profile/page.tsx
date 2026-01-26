"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  User,
  Mail,
  Phone,
  MapPin,
  Package,
  Settings,
  Bell,
  Shield,
  LogOut,
  Edit3,
  Camera,
  Check,
  Clock,
  Wrench,
  Calendar,
  ChevronRight,
  Home,
  CreditCard,
  FileText,
} from "lucide-react";

// Mock user data
const userData = {
  name: "Rajesh Kumar",
  email: "rajesh.kumar@example.com",
  phone: "+91 98765 43210",
  avatar: "",
  memberSince: "January 2024",
  address: "123, Green Park Extension, New Delhi - 110016",
};

// Mock product data
const userProducts = [
  {
    id: 1,
    name: "Oxipure Classic RO",
    model: "OXI-CL-2024",
    purchaseDate: "Jan 15, 2024",
    warrantyUntil: "Jan 15, 2026",
    status: "Active",
    image: "/images/whatsapp-20image-202026-01-22-20at-207.jpeg",
    nextService: "Feb 15, 2026",
  },
];

// Mock service history
const serviceHistory = [
  {
    id: 1,
    type: "Filter Replacement",
    date: "Dec 10, 2025",
    status: "Completed",
    technician: "Amit Singh",
  },
  {
    id: 2,
    type: "Annual Maintenance",
    date: "Oct 05, 2025",
    status: "Completed",
    technician: "Vikram Patel",
  },
  {
    id: 3,
    type: "Installation",
    date: "Jan 15, 2024",
    status: "Completed",
    technician: "Suresh Kumar",
  },
];

export default function ProfilePage() {
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: userData.name,
    email: userData.email,
    phone: userData.phone,
    address: userData.address,
  });

  const handleSave = () => {
    setIsEditing(false);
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
          <span className="text-foreground">My Profile</span>
        </nav>

        <div className="grid lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <Card className="sticky top-24">
              <CardContent className="p-6">
                {/* Profile Summary */}
                <div className="text-center mb-6">
                  <div className="relative inline-block">
                    <Avatar className="h-24 w-24 mx-auto">
                      <AvatarImage src={userData.avatar || "/placeholder.svg"} />
                      <AvatarFallback className="bg-primary text-primary-foreground text-2xl">
                        {userData.name.split(" ").map((n) => n[0]).join("")}
                      </AvatarFallback>
                    </Avatar>
                    <button className="absolute bottom-0 right-0 w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center shadow-lg hover:bg-primary/90 transition-colors">
                      <Camera className="h-4 w-4" />
                    </button>
                  </div>
                  <h2 className="mt-4 font-serif text-xl font-semibold">
                    {userData.name}
                  </h2>
                  <p className="text-sm text-muted-foreground">
                    Member since {userData.memberSince}
                  </p>
                  <Badge variant="secondary" className="mt-2">
                    Premium Member
                  </Badge>
                </div>

                {/* Quick Stats */}
                <div className="grid grid-cols-2 gap-3 mb-6">
                  <div className="bg-muted/50 rounded-lg p-3 text-center">
                    <div className="text-2xl font-bold text-primary">1</div>
                    <div className="text-xs text-muted-foreground">Products</div>
                  </div>
                  <div className="bg-muted/50 rounded-lg p-3 text-center">
                    <div className="text-2xl font-bold text-primary">3</div>
                    <div className="text-xs text-muted-foreground">Services</div>
                  </div>
                </div>

                {/* Navigation */}
                <nav className="space-y-1">
                  {[
                    { icon: User, label: "Profile", active: true, href: "/profile" },
                    { icon: Package, label: "My Products", href: "/profile" },
                    { icon: Wrench, label: "Service History", href: "/profile" },
                    { icon: CreditCard, label: "Payments", href: "/profile" },
                    { icon: FileText, label: "Invoices", href: "/bills" },
                    { icon: Settings, label: "Settings", href: "/profile" },
                  ].map((item, index) => (
                    <Link
                      key={index}
                      href={item.href}
                      className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors ${
                        item.active
                          ? "bg-primary/10 text-primary font-medium"
                          : "text-muted-foreground hover:bg-muted hover:text-foreground"
                      }`}
                    >
                      <item.icon className="h-4 w-4" />
                      {item.label}
                    </Link>
                  ))}
                </nav>

                <div className="mt-6 pt-6 border-t border-border">
                  <Link href="/">
                    <Button variant="outline" className="w-full bg-transparent" size="sm">
                      <LogOut className="mr-2 h-4 w-4" />
                      Sign Out
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3 space-y-6">
            <Tabs defaultValue="profile" className="space-y-6">
              <TabsList className="bg-muted/50 p-1">
                <TabsTrigger value="profile" className="gap-2">
                  <User className="h-4 w-4" />
                  Profile
                </TabsTrigger>
                <TabsTrigger value="products" className="gap-2">
                  <Package className="h-4 w-4" />
                  Products
                </TabsTrigger>
                <TabsTrigger value="services" className="gap-2">
                  <Wrench className="h-4 w-4" />
                  Services
                </TabsTrigger>
              </TabsList>

              {/* Profile Tab */}
              <TabsContent value="profile" className="space-y-6">
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between">
                    <div>
                      <CardTitle className="font-serif">Personal Information</CardTitle>
                      <CardDescription>
                        Manage your personal details and contact information
                      </CardDescription>
                    </div>
                    <Button
                      variant={isEditing ? "default" : "outline"}
                      size="sm"
                      onClick={() => (isEditing ? handleSave() : setIsEditing(true))}
                    >
                      {isEditing ? (
                        <>
                          <Check className="mr-2 h-4 w-4" />
                          Save Changes
                        </>
                      ) : (
                        <>
                          <Edit3 className="mr-2 h-4 w-4" />
                          Edit Profile
                        </>
                      )}
                    </Button>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="name">Full Name</Label>
                        {isEditing ? (
                          <div className="relative">
                            <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                            <Input
                              id="name"
                              value={formData.name}
                              onChange={(e) =>
                                setFormData({ ...formData, name: e.target.value })
                              }
                              className="pl-10"
                            />
                          </div>
                        ) : (
                          <div className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg">
                            <User className="h-4 w-4 text-muted-foreground" />
                            <span>{formData.name}</span>
                          </div>
                        )}
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="email">Email Address</Label>
                        {isEditing ? (
                          <div className="relative">
                            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                            <Input
                              id="email"
                              type="email"
                              value={formData.email}
                              onChange={(e) =>
                                setFormData({ ...formData, email: e.target.value })
                              }
                              className="pl-10"
                            />
                          </div>
                        ) : (
                          <div className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg">
                            <Mail className="h-4 w-4 text-muted-foreground" />
                            <span>{formData.email}</span>
                          </div>
                        )}
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="phone">Phone Number</Label>
                        {isEditing ? (
                          <div className="relative">
                            <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                            <Input
                              id="phone"
                              value={formData.phone}
                              onChange={(e) =>
                                setFormData({ ...formData, phone: e.target.value })
                              }
                              className="pl-10"
                            />
                          </div>
                        ) : (
                          <div className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg">
                            <Phone className="h-4 w-4 text-muted-foreground" />
                            <span>{formData.phone}</span>
                          </div>
                        )}
                      </div>

                      <div className="space-y-2 md:col-span-2">
                        <Label htmlFor="address">Address</Label>
                        {isEditing ? (
                          <div className="relative">
                            <MapPin className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                            <Input
                              id="address"
                              value={formData.address}
                              onChange={(e) =>
                                setFormData({ ...formData, address: e.target.value })
                              }
                              className="pl-10"
                            />
                          </div>
                        ) : (
                          <div className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg">
                            <MapPin className="h-4 w-4 text-muted-foreground" />
                            <span>{formData.address}</span>
                          </div>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Security Card */}
                <Card>
                  <CardHeader>
                    <CardTitle className="font-serif flex items-center gap-2">
                      <Shield className="h-5 w-5 text-primary" />
                      Security Settings
                    </CardTitle>
                    <CardDescription>
                      Manage your password and account security
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center justify-between p-4 bg-muted/50 rounded-lg">
                      <div>
                        <p className="font-medium">Password</p>
                        <p className="text-sm text-muted-foreground">
                          Last changed 30 days ago
                        </p>
                      </div>
                      <Button variant="outline" size="sm">
                        Change Password
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Products Tab */}
              <TabsContent value="products" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="font-serif">My Products</CardTitle>
                    <CardDescription>
                      View and manage your registered Oxipure products
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    {userProducts.map((product) => (
                      <div
                        key={product.id}
                        className="flex flex-col md:flex-row gap-6 p-4 bg-muted/30 rounded-xl"
                      >
                        <div className="w-full md:w-48 h-48 relative rounded-lg overflow-hidden bg-card">
                          <Image
                            src={product.image || "/placeholder.svg"}
                            alt={product.name}
                            fill
                            className="object-contain p-4"
                          />
                        </div>
                        <div className="flex-1 space-y-4">
                          <div className="flex items-start justify-between">
                            <div>
                              <h3 className="font-serif text-xl font-semibold">
                                {product.name}
                              </h3>
                              <p className="text-sm text-muted-foreground">
                                Model: {product.model}
                              </p>
                            </div>
                            <Badge
                              variant="secondary"
                              className="bg-green-100 text-green-700"
                            >
                              {product.status}
                            </Badge>
                          </div>

                          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                            <div>
                              <p className="text-xs text-muted-foreground">
                                Purchase Date
                              </p>
                              <p className="font-medium flex items-center gap-1.5">
                                <Calendar className="h-3.5 w-3.5" />
                                {product.purchaseDate}
                              </p>
                            </div>
                            <div>
                              <p className="text-xs text-muted-foreground">
                                Warranty Until
                              </p>
                              <p className="font-medium flex items-center gap-1.5">
                                <Shield className="h-3.5 w-3.5" />
                                {product.warrantyUntil}
                              </p>
                            </div>
                            <div>
                              <p className="text-xs text-muted-foreground">
                                Next Service
                              </p>
                              <p className="font-medium flex items-center gap-1.5">
                                <Wrench className="h-3.5 w-3.5" />
                                {product.nextService}
                              </p>
                            </div>
                          </div>

                          <div className="flex flex-wrap gap-3">
                            <Button size="sm">
                              <Wrench className="mr-2 h-4 w-4" />
                              Request Service
                            </Button>
                            <Button variant="outline" size="sm">
                              View Details
                            </Button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Services Tab */}
              <TabsContent value="services" className="space-y-6">
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between">
                    <div>
                      <CardTitle className="font-serif">Service History</CardTitle>
                      <CardDescription>
                        View all past and upcoming service appointments
                      </CardDescription>
                    </div>
                    <Button>
                      <Wrench className="mr-2 h-4 w-4" />
                      Book Service
                    </Button>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {serviceHistory.map((service, index) => (
                        <div
                          key={service.id}
                          className={`flex items-center gap-4 p-4 rounded-lg ${
                            index === 0 ? "bg-primary/5 border border-primary/20" : "bg-muted/30"
                          }`}
                        >
                          <div
                            className={`w-10 h-10 rounded-full flex items-center justify-center ${
                              service.status === "Completed"
                                ? "bg-green-100 text-green-600"
                                : "bg-amber-100 text-amber-600"
                            }`}
                          >
                            {service.status === "Completed" ? (
                              <Check className="h-5 w-5" />
                            ) : (
                              <Clock className="h-5 w-5" />
                            )}
                          </div>
                          <div className="flex-1">
                            <p className="font-medium">{service.type}</p>
                            <p className="text-sm text-muted-foreground">
                              Technician: {service.technician}
                            </p>
                          </div>
                          <div className="text-right">
                            <p className="text-sm font-medium">{service.date}</p>
                            <Badge
                              variant="secondary"
                              className={
                                service.status === "Completed"
                                  ? "bg-green-100 text-green-700"
                                  : "bg-amber-100 text-amber-700"
                              }
                            >
                              {service.status}
                            </Badge>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>
    </div>
  );
}
