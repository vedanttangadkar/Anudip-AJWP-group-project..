"use client";

import { useState } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Search,
  MoreHorizontal,
  Edit,
  Trash2,
  Eye,
  Plus,
  Package,
  TrendingUp,
  Archive,
} from "lucide-react";

interface Product {
  id: string;
  name: string;
  tagline: string;
  price: number;
  originalPrice: number;
  image: string;
  category: string;
  stock: number;
  status: "Active" | "Inactive" | "Out of Stock";
  sales: number;
}

const mockProducts: Product[] = [
  {
    id: "PRD-001",
    name: "Oxipure Classic",
    tagline: "RO + UV + TDS Alkaline",
    price: 14999,
    originalPrice: 18999,
    image: "/products/oxipure-classic.jpeg",
    category: "Home",
    stock: 50,
    status: "Active",
    sales: 234,
  },
  {
    id: "PRD-002",
    name: "Aqua Nine N302",
    tagline: "Modern Design with Smart LED",
    price: 16999,
    originalPrice: 21999,
    image: "/products/aqua-nine.jpeg",
    category: "Home",
    stock: 35,
    status: "Active",
    sales: 156,
  },
  {
    id: "PRD-003",
    name: "Commercial R.O. Plant",
    tagline: "RO 50 LPH - Reverse Osmosis System",
    price: 45999,
    originalPrice: 55999,
    image: "/products/commercial-ro-plant.jpeg",
    category: "Commercial",
    stock: 15,
    status: "Active",
    sales: 89,
  },
  {
    id: "PRD-004",
    name: "Purosis Premium Silver",
    tagline: "A 21st-century symbol of sophistication",
    price: 24999,
    originalPrice: 32999,
    image: "/products/purosis-premium-silver.jpeg",
    category: "Premium",
    stock: 25,
    status: "Active",
    sales: 156,
  },
  {
    id: "PRD-005",
    name: "Aqua Blinz LED",
    tagline: "Triple Power Technology",
    price: 17999,
    originalPrice: 22999,
    image: "/products/aqua-blinz-led.jpeg",
    category: "Home",
    stock: 0,
    status: "Out of Stock",
    sales: 210,
  },
  {
    id: "PRD-006",
    name: "Tejas NEXLin",
    tagline: "Zinc + Copper + Alkaline Technology",
    price: 28999,
    originalPrice: 36999,
    image: "/products/tejas-nexlin.jpeg",
    category: "Premium",
    stock: 20,
    status: "Active",
    sales: 98,
  },
  {
    id: "PRD-007",
    name: "Purosis Puro Pink",
    tagline: "A blend of purity and care",
    price: 22999,
    originalPrice: 29999,
    image: "/products/purosis-puro-pink.jpeg",
    category: "Premium",
    stock: 30,
    status: "Active",
    sales: 187,
  },
  {
    id: "PRD-008",
    name: "Aqua Mars Black",
    tagline: "Modern Design - Reverse Osmosis System",
    price: 19999,
    originalPrice: 25999,
    image: "/products/aqua-mars-black.jpeg",
    category: "Home",
    stock: 40,
    status: "Active",
    sales: 123,
  },
];

export default function AdminProductsPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [products] = useState<Product[]>(mockProducts);

  const filteredProducts = products.filter(
    (product) =>
      product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const totalProducts = products.length;
  const activeProducts = products.filter((p) => p.status === "Active").length;
  const outOfStock = products.filter((p) => p.status === "Out of Stock").length;

  return (
    <div className="space-y-6">
      {/* Page header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-serif font-bold text-foreground">Products</h1>
          <p className="text-muted-foreground">Manage your water purifier inventory</p>
        </div>
        <Button>
          <Plus className="h-4 w-4 mr-2" />
          Add Product
        </Button>
      </div>

      {/* Stats cards */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="rounded-lg bg-primary/10 p-3">
                <Package className="h-6 w-6 text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">{totalProducts}</p>
                <p className="text-sm text-muted-foreground">Total Products</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="rounded-lg bg-green-100 p-3">
                <TrendingUp className="h-6 w-6 text-green-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">{activeProducts}</p>
                <p className="text-sm text-muted-foreground">Active Products</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="rounded-lg bg-red-100 p-3">
                <Archive className="h-6 w-6 text-red-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">{outOfStock}</p>
                <p className="text-sm text-muted-foreground">Out of Stock</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Products table */}
      <Card>
        <CardHeader>
          <div className="flex flex-col sm:flex-row sm:items-center gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search by name, category, or ID..."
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
                <TableHead>Product</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Price</TableHead>
                <TableHead>Stock</TableHead>
                <TableHead>Sales</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredProducts.map((product) => (
                <TableRow key={product.id}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <div className="relative h-12 w-12 rounded-lg overflow-hidden bg-muted">
                        <Image
                          src={product.image}
                          alt={product.name}
                          fill
                          className="object-cover"
                        />
                      </div>
                      <div>
                        <p className="font-medium">{product.name}</p>
                        <p className="text-xs text-muted-foreground">{product.tagline}</p>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline">{product.category}</Badge>
                  </TableCell>
                  <TableCell>
                    <div>
                      <p className="font-medium">₹{product.price.toLocaleString()}</p>
                      <p className="text-xs text-muted-foreground line-through">
                        ₹{product.originalPrice.toLocaleString()}
                      </p>
                    </div>
                  </TableCell>
                  <TableCell>{product.stock}</TableCell>
                  <TableCell>{product.sales}</TableCell>
                  <TableCell>
                    <Badge
                      variant={
                        product.status === "Active"
                          ? "default"
                          : product.status === "Out of Stock"
                          ? "destructive"
                          : "secondary"
                      }
                      className={product.status === "Active" ? "bg-green-100 text-green-700" : ""}
                    >
                      {product.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuLabel>Actions</DropdownMenuLabel>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem>
                          <Eye className="h-4 w-4 mr-2" />
                          View Details
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                          <Edit className="h-4 w-4 mr-2" />
                          Edit Product
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem className="text-destructive">
                          <Trash2 className="h-4 w-4 mr-2" />
                          Delete Product
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
