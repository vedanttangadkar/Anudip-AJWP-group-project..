"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/auth-context";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Eye,
  EyeOff,
  Mail,
  Lock,
  ArrowLeft,
  Loader2,
  ShieldCheck,
  AlertCircle,
} from "lucide-react";

export default function AdminLoginPage() {
  const router = useRouter();
  const { adminSignIn, isAdmin, isLoading: authLoading } = useAuth();
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loginError, setLoginError] = useState<string | null>(null);

  // Redirect if already logged in as admin
  useEffect(() => {
    if (!authLoading && isAdmin) {
      router.push("/admin");
    }
  }, [isAdmin, authLoading, router]);

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.email) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Please enter a valid email";
    }
    if (!formData.password) {
      newErrors.password = "Password is required";
    } else if (formData.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsLoading(true);
    setLoginError(null);

    const result = await adminSignIn(formData.email, formData.password);

    if (result.success) {
      router.push("/admin");
    } else {
      setLoginError(result.error || "Invalid credentials");
      setIsLoading(false);
    }
  };

  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background flex">
      {/* Left Side - Branding */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 relative overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:50px_50px]" />
        <div className="relative z-10 flex flex-col justify-center px-12 xl:px-20">
          <Link href="/" className="mb-8">
            <Image
              src="/logo.png"
              alt="Oxipure Logo"
              width={180}
              height={60}
              className="h-16 w-auto brightness-0 invert"
            />
          </Link>
          <div className="flex items-center gap-3 mb-6">
            <div className="p-3 rounded-xl bg-primary/20 border border-primary/30">
              <ShieldCheck className="h-8 w-8 text-primary" />
            </div>
            <div>
              <span className="text-primary font-semibold text-sm uppercase tracking-wider">
                Secure Access
              </span>
            </div>
          </div>
          <h1 className="font-serif text-4xl xl:text-5xl font-bold text-white mb-6 text-balance">
            Admin Control Panel
          </h1>
          <p className="text-slate-400 text-lg leading-relaxed max-w-md">
            Access the administrative dashboard to manage products, users,
            invoices, and monitor business operations.
          </p>
          <div className="mt-12 space-y-4">
            <div className="flex items-center gap-3 text-slate-300">
              <div className="h-2 w-2 rounded-full bg-green-500" />
              <span>Manage Products & Inventory</span>
            </div>
            <div className="flex items-center gap-3 text-slate-300">
              <div className="h-2 w-2 rounded-full bg-green-500" />
              <span>View & Send Customer Invoices</span>
            </div>
            <div className="flex items-center gap-3 text-slate-300">
              <div className="h-2 w-2 rounded-full bg-green-500" />
              <span>Monitor Sales & Revenue</span>
            </div>
            <div className="flex items-center gap-3 text-slate-300">
              <div className="h-2 w-2 rounded-full bg-green-500" />
              <span>User Management & Support</span>
            </div>
          </div>
        </div>
        {/* Decorative Elements */}
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute top-20 right-20 w-64 h-64 bg-slate-700/30 rounded-full blur-2xl" />
      </div>

      {/* Right Side - Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 sm:p-12">
        <div className="w-full max-w-md">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-8"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </Link>

          <Card className="border-0 shadow-2xl shadow-primary/5">
            <CardHeader className="space-y-1 pb-6">
              <div className="lg:hidden mb-4 flex items-center gap-3">
                <Image
                  src="/logo.png"
                  alt="Oxipure Logo"
                  width={120}
                  height={40}
                  className="h-10 w-auto"
                />
                <div className="p-2 rounded-lg bg-primary/10">
                  <ShieldCheck className="h-5 w-5 text-primary" />
                </div>
              </div>
              <CardTitle className="font-serif text-2xl flex items-center gap-2">
                Admin Login
              </CardTitle>
              <CardDescription>
                Enter your admin credentials to access the dashboard
              </CardDescription>
            </CardHeader>
            <CardContent>
              {loginError && (
                <div className="mb-4 p-3 rounded-lg bg-destructive/10 border border-destructive/20 flex items-center gap-2 text-destructive">
                  <AlertCircle className="h-4 w-4 flex-shrink-0" />
                  <p className="text-sm">{loginError}</p>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="email">Admin Email</Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="email"
                      type="email"
                      placeholder="admin@oxipure.com"
                      className="pl-10"
                      value={formData.email}
                      onChange={(e) => {
                        setFormData({ ...formData, email: e.target.value });
                        setLoginError(null);
                      }}
                    />
                  </div>
                  {errors.email && (
                    <p className="text-sm text-destructive">{errors.email}</p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="password">Password</Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="password"
                      type={showPassword ? "text" : "password"}
                      placeholder="Enter admin password"
                      className="pl-10 pr-10"
                      value={formData.password}
                      onChange={(e) => {
                        setFormData({ ...formData, password: e.target.value });
                        setLoginError(null);
                      }}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                    >
                      {showPassword ? (
                        <EyeOff className="h-4 w-4" />
                      ) : (
                        <Eye className="h-4 w-4" />
                      )}
                    </button>
                  </div>
                  {errors.password && (
                    <p className="text-sm text-destructive">{errors.password}</p>
                  )}
                </div>

                <Button
                  type="submit"
                  className="w-full"
                  size="lg"
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Verifying...
                    </>
                  ) : (
                    <>
                      <ShieldCheck className="mr-2 h-4 w-4" />
                      Access Admin Panel
                    </>
                  )}
                </Button>
              </form>

              <div className="mt-6 p-4 rounded-lg bg-muted/50 border border-border">
                <p className="text-xs text-muted-foreground text-center">
                  This is a secure admin area. Unauthorized access attempts are
                  logged and monitored.
                </p>
              </div>

              <p className="mt-6 text-center text-sm text-muted-foreground">
                Not an admin?{" "}
                <Link
                  href="/signin"
                  className="text-primary font-medium hover:underline"
                >
                  Go to customer login
                </Link>
              </p>
            </CardContent>
          </Card>

          {/* Demo credentials hint */}
          <div className="mt-6 p-4 rounded-lg bg-amber-50 border border-amber-200 dark:bg-amber-900/20 dark:border-amber-800">
            <p className="text-xs font-medium text-amber-800 dark:text-amber-200 mb-1">
              Demo Admin Credentials:
            </p>
            <p className="text-xs text-amber-700 dark:text-amber-300">
              Email: <code className="bg-amber-100 dark:bg-amber-800 px-1 rounded">admin@oxipure.com</code>
            </p>
            <p className="text-xs text-amber-700 dark:text-amber-300">
              Password: <code className="bg-amber-100 dark:bg-amber-800 px-1 rounded">Admin@123</code>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
