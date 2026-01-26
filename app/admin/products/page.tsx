"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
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
  Upload,
  X,
  ImagePlus,
  Save,
  IndianRupee,
} from "lucide-react";

interface ProductFeature {
  id: string;
  text: string;
}

interface ProductSpecs {
  technology: string;
  stages: string;
  capacity: string;
  storage: string;
  tds: string;
  power: string;
  warranty: string;
}

interface Product {
  id: string;
  name: string;
  tagline: string;
  description: string;
  price: number;
  originalPrice: number;
  image: string;
  category: string;
  stock: number;
  status: "Active" | "Inactive" | "Out of Stock";
  sales: number;
  badge: string;
  features: ProductFeature[];
  specs: ProductSpecs;
}

const defaultSpecs: ProductSpecs = {
  technology: "",
  stages: "",
  capacity: "",
  storage: "",
  tds: "",
  power: "",
  warranty: "",
};

const initialProducts: Product[] = [
  {
    id: "PRD-001",
    name: "Oxipure Classic",
    tagline: "RO + UV + TDS Alkaline",
    description: "Premium water purifier with advanced 7-stage purification technology for pure and healthy drinking water.",
    price: 14999,
    originalPrice: 18999,
    image: "/products/oxipure-classic.jpeg",
    category: "Home",
    stock: 50,
    status: "Active",
    sales: 234,
    badge: "Best Seller",
    features: [
      { id: "1", text: "RO + UV + TDS Technology" },
      { id: "2", text: "Alkaline Water Output" },
      { id: "3", text: "7-Stage Purification" },
      { id: "4", text: "10L Storage Tank" },
      { id: "5", text: "ISO 9001:2015 Certified" },
    ],
    specs: {
      technology: "RO + UV + TDS + Alkaline",
      stages: "7-Stage Purification",
      capacity: "10-15 L/hour",
      storage: "10L Tank",
      tds: "Up to 2000 ppm inlet",
      power: "30-50W",
      warranty: "2 Years",
    },
  },
  {
    id: "PRD-002",
    name: "Aqua Nine N302",
    tagline: "Modern Design with Smart LED",
    description: "Elegant water purifier with digital LED display and invisible screw design for modern homes.",
    price: 16999,
    originalPrice: 21999,
    image: "/products/aqua-nine.jpeg",
    category: "Home",
    stock: 35,
    status: "Active",
    sales: 156,
    badge: "Premium",
    features: [
      { id: "1", text: "Digital LED Display" },
      { id: "2", text: "Invisible Screw Design" },
      { id: "3", text: "Heavy Food Grade Cabinet" },
      { id: "4", text: "10L Large Storage Tank" },
      { id: "5", text: "Easy Service & Installation" },
    ],
    specs: {
      technology: "RO + UV + UF",
      stages: "8-Stage Purification",
      capacity: "12 L/hour",
      storage: "10L Tank",
      tds: "Up to 1500 ppm inlet",
      power: "35W",
      warranty: "2 Years",
    },
  },
  {
    id: "PRD-003",
    name: "Commercial R.O. Plant",
    tagline: "RO 50 LPH - Reverse Osmosis System",
    description: "Industrial-grade commercial RO plant with 50 LPH capacity, ideal for offices, restaurants, and commercial establishments.",
    price: 45999,
    originalPrice: 55999,
    image: "/products/commercial-ro-plant.jpeg",
    category: "Commercial",
    stock: 15,
    status: "Active",
    sales: 89,
    badge: "Commercial",
    features: [
      { id: "1", text: "50 LPH High Capacity Output" },
      { id: "2", text: "5-Stage Control System" },
      { id: "3", text: "Industrial Grade Filtration" },
      { id: "4", text: "Heavy Duty Construction" },
      { id: "5", text: "Ideal for Offices & Restaurants" },
    ],
    specs: {
      technology: "Commercial RO System",
      stages: "5-Stage Control System",
      capacity: "50 L/hour",
      storage: "External Tank Compatible",
      tds: "Up to 2500 ppm inlet",
      power: "100W",
      warranty: "2 Years",
    },
  },
  {
    id: "PRD-004",
    name: "Purosis Premium Silver",
    tagline: "A 21st-century symbol of sophistication",
    description: "Experience the extraordinary with Purosis Premium Silver - redefining purity with elegant design and advanced alkaline technology.",
    price: 24999,
    originalPrice: 32999,
    image: "/products/purosis-premium-silver.jpeg",
    category: "Premium",
    stock: 25,
    status: "Active",
    sales: 156,
    badge: "Premium",
    features: [
      { id: "1", text: "RO + ALK Alkaline Technology" },
      { id: "2", text: "Premium Silver Finish" },
      { id: "3", text: "Redefining Purity Design" },
      { id: "4", text: "LED Indicator Panel" },
      { id: "5", text: "Sleek Modern Aesthetics" },
    ],
    specs: {
      technology: "RO + Alkaline",
      stages: "7-Stage Purification",
      capacity: "12 L/hour",
      storage: "10L Tank",
      tds: "Up to 2000 ppm inlet",
      power: "35W",
      warranty: "3 Years",
    },
  },
  {
    id: "PRD-005",
    name: "Aqua Blinz LED",
    tagline: "Triple Power Technology",
    description: "Trust our purity with triple power technology featuring zinc, copper, and alkaline for healthier water.",
    price: 17999,
    originalPrice: 22999,
    image: "/products/aqua-blinz-led.jpeg",
    category: "Home",
    stock: 0,
    status: "Out of Stock",
    sales: 210,
    badge: "Best Seller",
    features: [
      { id: "1", text: "Triple Power Technology" },
      { id: "2", text: "3-in-1 Copper + Alkaline" },
      { id: "3", text: "Smart LED Display Panel" },
      { id: "4", text: "Modern Dark Design" },
      { id: "5", text: "Touch Button Controls" },
    ],
    specs: {
      technology: "RO + Zinc + Copper + Alkaline",
      stages: "5-Stage Technology",
      capacity: "10 L/hour",
      storage: "8L Tank",
      tds: "Up to 1500 ppm inlet",
      power: "30W",
      warranty: "2 Years",
    },
  },
  {
    id: "PRD-006",
    name: "Tejas NEXLin",
    tagline: "Zinc + Copper + Alkaline Technology",
    description: "Premium water purifier with visible filtration system and advanced zinc, copper, and alkaline technology.",
    price: 28999,
    originalPrice: 36999,
    image: "/products/tejas-nexlin.jpeg",
    category: "Premium",
    stock: 20,
    status: "Active",
    sales: 98,
    badge: "Premium",
    features: [
      { id: "1", text: "Visible Filtration System" },
      { id: "2", text: "Zinc + Copper + Alkaline" },
      { id: "3", text: "LED Display Panel" },
      { id: "4", text: "Premium Black Design" },
      { id: "5", text: "Advanced Purification" },
    ],
    specs: {
      technology: "RO + UV + Zinc + Copper + Alkaline",
      stages: "8-Stage Purification",
      capacity: "15 L/hour",
      storage: "12L Tank",
      tds: "Up to 2500 ppm inlet",
      power: "45W",
      warranty: "3 Years",
    },
  },
  {
    id: "PRD-007",
    name: "Purosis Puro Pink",
    tagline: "A blend of purity and care",
    description: "Surprise every daughter in your family with Puro Pink - a blend of purity and care, the perfect gift for a lifetime of hydration bliss.",
    price: 22999,
    originalPrice: 29999,
    image: "/products/purosis-puro-pink.jpeg",
    category: "Premium",
    stock: 30,
    status: "Active",
    sales: 187,
    badge: "Special",
    features: [
      { id: "1", text: "RO + ALK Alkaline Technology" },
      { id: "2", text: "Elegant Pink Finish" },
      { id: "3", text: "Redefining Purity Design" },
      { id: "4", text: "Perfect Family Gift" },
      { id: "5", text: "Lifetime Hydration Bliss" },
    ],
    specs: {
      technology: "RO + Alkaline",
      stages: "7-Stage Purification",
      capacity: "12 L/hour",
      storage: "10L Tank",
      tds: "Up to 2000 ppm inlet",
      power: "35W",
      warranty: "3 Years",
    },
  },
  {
    id: "PRD-008",
    name: "Aqua Mars Black",
    tagline: "Modern Design - Reverse Osmosis System",
    description: "Modern black RO system with unbreakable cabinet and detachable tank for easy maintenance.",
    price: 19999,
    originalPrice: 25999,
    image: "/products/aqua-mars-black.jpeg",
    category: "Home",
    stock: 40,
    status: "Active",
    sales: 123,
    badge: "New",
    features: [
      { id: "1", text: "Unbreakable Cabinet" },
      { id: "2", text: "10 Ltr. Detachable Tank" },
      { id: "3", text: "Modern Black Design" },
      { id: "4", text: "High Build Quality" },
      { id: "5", text: "New Look Aesthetics" },
    ],
    specs: {
      technology: "RO + UV + UF",
      stages: "8-Stage Purification",
      capacity: "12 L/hour",
      storage: "10L Detachable Tank",
      tds: "Up to 2000 ppm inlet",
      power: "35W",
      warranty: "2 Years",
    },
  },
];

const categories = ["Home", "Premium", "Commercial"];
const badges = ["Best Seller", "Premium", "New", "Special", "Commercial", "Value Pick", "Popular", "Bulk Deals"];
const statuses = ["Active", "Inactive", "Out of Stock"];

export default function AdminProductsPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [isViewDialogOpen, setIsViewDialogOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Form state
  const [formData, setFormData] = useState<Partial<Product>>({
    name: "",
    tagline: "",
    description: "",
    price: 0,
    originalPrice: 0,
    image: "",
    category: "Home",
    stock: 0,
    status: "Active",
    badge: "New",
    features: [],
    specs: { ...defaultSpecs },
  });
  const [newFeature, setNewFeature] = useState("");

  const filteredProducts = products.filter(
    (product) =>
      product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const totalProducts = products.length;
  const activeProducts = products.filter((p) => p.status === "Active").length;
  const outOfStock = products.filter((p) => p.status === "Out of Stock").length;

  const resetForm = () => {
    setFormData({
      name: "",
      tagline: "",
      description: "",
      price: 0,
      originalPrice: 0,
      image: "",
      category: "Home",
      stock: 0,
      status: "Active",
      badge: "New",
      features: [],
      specs: { ...defaultSpecs },
    });
    setImagePreview(null);
    setNewFeature("");
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result as string;
        setImagePreview(base64String);
        setFormData((prev) => ({ ...prev, image: base64String }));
      };
      reader.readAsDataURL(file);
    }
  };

  const addFeature = () => {
    if (newFeature.trim()) {
      const newFeatureObj: ProductFeature = {
        id: Date.now().toString(),
        text: newFeature.trim(),
      };
      setFormData((prev) => ({
        ...prev,
        features: [...(prev.features || []), newFeatureObj],
      }));
      setNewFeature("");
    }
  };

  const removeFeature = (featureId: string) => {
    setFormData((prev) => ({
      ...prev,
      features: (prev.features || []).filter((f) => f.id !== featureId),
    }));
  };

  const handleAddProduct = () => {
    const newProduct: Product = {
      id: `PRD-${String(products.length + 1).padStart(3, "0")}`,
      name: formData.name || "",
      tagline: formData.tagline || "",
      description: formData.description || "",
      price: formData.price || 0,
      originalPrice: formData.originalPrice || 0,
      image: formData.image || "/placeholder.svg?height=300&width=300",
      category: formData.category || "Home",
      stock: formData.stock || 0,
      status: (formData.status as "Active" | "Inactive" | "Out of Stock") || "Active",
      sales: 0,
      badge: formData.badge || "New",
      features: formData.features || [],
      specs: formData.specs || { ...defaultSpecs },
    };
    setProducts((prev) => [...prev, newProduct]);
    setIsAddDialogOpen(false);
    resetForm();
  };

  const handleEditProduct = () => {
    if (!selectedProduct) return;
    setProducts((prev) =>
      prev.map((p) =>
        p.id === selectedProduct.id
          ? {
              ...p,
              name: formData.name || p.name,
              tagline: formData.tagline || p.tagline,
              description: formData.description || p.description,
              price: formData.price || p.price,
              originalPrice: formData.originalPrice || p.originalPrice,
              image: formData.image || p.image,
              category: formData.category || p.category,
              stock: formData.stock ?? p.stock,
              status: (formData.status as "Active" | "Inactive" | "Out of Stock") || p.status,
              badge: formData.badge || p.badge,
              features: formData.features || p.features,
              specs: formData.specs || p.specs,
            }
          : p
      )
    );
    setIsEditDialogOpen(false);
    setSelectedProduct(null);
    resetForm();
  };

  const handleDeleteProduct = () => {
    if (!selectedProduct) return;
    setProducts((prev) => prev.filter((p) => p.id !== selectedProduct.id));
    setIsDeleteDialogOpen(false);
    setSelectedProduct(null);
  };

  const openEditDialog = (product: Product) => {
    setSelectedProduct(product);
    setFormData({
      name: product.name,
      tagline: product.tagline,
      description: product.description,
      price: product.price,
      originalPrice: product.originalPrice,
      image: product.image,
      category: product.category,
      stock: product.stock,
      status: product.status,
      badge: product.badge,
      features: [...product.features],
      specs: { ...product.specs },
    });
    setImagePreview(product.image);
    setIsEditDialogOpen(true);
  };

  const openViewDialog = (product: Product) => {
    setSelectedProduct(product);
    setIsViewDialogOpen(true);
  };

  const openDeleteDialog = (product: Product) => {
    setSelectedProduct(product);
    setIsDeleteDialogOpen(true);
  };

  const ProductFormFields = () => (
    <div className="grid gap-6 max-h-[70vh] overflow-y-auto pr-2">
      {/* Basic Info */}
      <div className="space-y-4">
        <h3 className="font-semibold text-foreground border-b pb-2">Basic Information</h3>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="name">Product Name *</Label>
            <Input
              id="name"
              value={formData.name}
              onChange={(e) => setFormData((prev) => ({ ...prev, name: e.target.value }))}
              placeholder="Enter product name"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="tagline">Tagline *</Label>
            <Input
              id="tagline"
              value={formData.tagline}
              onChange={(e) => setFormData((prev) => ({ ...prev, tagline: e.target.value }))}
              placeholder="Short tagline for the product"
            />
          </div>
        </div>
        <div className="space-y-2">
          <Label htmlFor="description">Description</Label>
          <Textarea
            id="description"
            value={formData.description}
            onChange={(e) => setFormData((prev) => ({ ...prev, description: e.target.value }))}
            placeholder="Detailed product description"
            rows={3}
          />
        </div>
      </div>

      {/* Image Upload */}
      <div className="space-y-4">
        <h3 className="font-semibold text-foreground border-b pb-2">Product Image</h3>
        <div className="flex items-start gap-4">
          <div
            className="relative h-32 w-32 rounded-lg border-2 border-dashed border-muted-foreground/25 flex items-center justify-center cursor-pointer hover:border-primary/50 transition-colors overflow-hidden bg-muted"
            onClick={() => fileInputRef.current?.click()}
          >
            {imagePreview ? (
              <>
                <Image src={imagePreview} alt="Preview" fill className="object-cover" />
                <button
                  type="button"
                  className="absolute top-1 right-1 p-1 bg-destructive text-destructive-foreground rounded-full"
                  onClick={(e) => {
                    e.stopPropagation();
                    setImagePreview(null);
                    setFormData((prev) => ({ ...prev, image: "" }));
                  }}
                >
                  <X className="h-3 w-3" />
                </button>
              </>
            ) : (
              <div className="text-center p-2">
                <ImagePlus className="h-8 w-8 mx-auto text-muted-foreground" />
                <p className="text-xs text-muted-foreground mt-1">Upload Image</p>
              </div>
            )}
          </div>
          <input
            type="file"
            ref={fileInputRef}
            className="hidden"
            accept="image/*"
            onChange={handleImageUpload}
          />
          <div className="flex-1 space-y-2">
            <Label htmlFor="imageUrl">Or enter Image URL</Label>
            <Input
              id="imageUrl"
              value={formData.image?.startsWith("data:") ? "" : formData.image}
              onChange={(e) => {
                setFormData((prev) => ({ ...prev, image: e.target.value }));
                setImagePreview(e.target.value);
              }}
              placeholder="/products/your-image.jpeg"
            />
            <p className="text-xs text-muted-foreground">
              Upload an image or enter a URL path like /products/product-name.jpeg
            </p>
          </div>
        </div>
      </div>

      {/* Pricing */}
      <div className="space-y-4">
        <h3 className="font-semibold text-foreground border-b pb-2">Pricing & Stock</h3>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-2">
            <Label htmlFor="price">Selling Price (INR) *</Label>
            <div className="relative">
              <IndianRupee className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                id="price"
                type="number"
                value={formData.price}
                onChange={(e) => setFormData((prev) => ({ ...prev, price: Number(e.target.value) }))}
                className="pl-9"
                placeholder="14999"
              />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="originalPrice">Original Price (MRP)</Label>
            <div className="relative">
              <IndianRupee className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                id="originalPrice"
                type="number"
                value={formData.originalPrice}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, originalPrice: Number(e.target.value) }))
                }
                className="pl-9"
                placeholder="18999"
              />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="stock">Stock Quantity</Label>
            <Input
              id="stock"
              type="number"
              value={formData.stock}
              onChange={(e) => setFormData((prev) => ({ ...prev, stock: Number(e.target.value) }))}
              placeholder="50"
            />
          </div>
          <div className="space-y-2">
            <Label>Status</Label>
            <Select
              value={formData.status}
              onValueChange={(value) => setFormData((prev) => ({ ...prev, status: value as "Active" | "Inactive" | "Out of Stock" }))}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select status" />
              </SelectTrigger>
              <SelectContent>
                {statuses.map((status) => (
                  <SelectItem key={status} value={status}>
                    {status}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label>Category</Label>
            <Select
              value={formData.category}
              onValueChange={(value) => setFormData((prev) => ({ ...prev, category: value }))}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select category" />
              </SelectTrigger>
              <SelectContent>
                {categories.map((cat) => (
                  <SelectItem key={cat} value={cat}>
                    {cat}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label>Badge</Label>
            <Select
              value={formData.badge}
              onValueChange={(value) => setFormData((prev) => ({ ...prev, badge: value }))}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select badge" />
              </SelectTrigger>
              <SelectContent>
                {badges.map((badge) => (
                  <SelectItem key={badge} value={badge}>
                    {badge}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      {/* Features */}
      <div className="space-y-4">
        <h3 className="font-semibold text-foreground border-b pb-2">Product Features</h3>
        <div className="flex gap-2">
          <Input
            value={newFeature}
            onChange={(e) => setNewFeature(e.target.value)}
            placeholder="Add a feature (e.g., 7-Stage Purification)"
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                addFeature();
              }
            }}
          />
          <Button type="button" onClick={addFeature} variant="outline">
            <Plus className="h-4 w-4" />
          </Button>
        </div>
        <div className="flex flex-wrap gap-2">
          {formData.features?.map((feature) => (
            <Badge key={feature.id} variant="secondary" className="gap-1 pr-1">
              {feature.text}
              <button
                type="button"
                onClick={() => removeFeature(feature.id)}
                className="ml-1 hover:text-destructive"
              >
                <X className="h-3 w-3" />
              </button>
            </Badge>
          ))}
          {(!formData.features || formData.features.length === 0) && (
            <p className="text-sm text-muted-foreground">No features added yet</p>
          )}
        </div>
      </div>

      {/* Specifications */}
      <div className="space-y-4">
        <h3 className="font-semibold text-foreground border-b pb-2">Technical Specifications</h3>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="technology">Technology</Label>
            <Input
              id="technology"
              value={formData.specs?.technology}
              onChange={(e) =>
                setFormData((prev) => ({
                  ...prev,
                  specs: { ...prev.specs!, technology: e.target.value },
                }))
              }
              placeholder="RO + UV + TDS + Alkaline"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="stages">Purification Stages</Label>
            <Input
              id="stages"
              value={formData.specs?.stages}
              onChange={(e) =>
                setFormData((prev) => ({
                  ...prev,
                  specs: { ...prev.specs!, stages: e.target.value },
                }))
              }
              placeholder="7-Stage Purification"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="capacity">Capacity</Label>
            <Input
              id="capacity"
              value={formData.specs?.capacity}
              onChange={(e) =>
                setFormData((prev) => ({
                  ...prev,
                  specs: { ...prev.specs!, capacity: e.target.value },
                }))
              }
              placeholder="10-15 L/hour"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="storage">Storage Tank</Label>
            <Input
              id="storage"
              value={formData.specs?.storage}
              onChange={(e) =>
                setFormData((prev) => ({
                  ...prev,
                  specs: { ...prev.specs!, storage: e.target.value },
                }))
              }
              placeholder="10L Tank"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="tds">TDS Range</Label>
            <Input
              id="tds"
              value={formData.specs?.tds}
              onChange={(e) =>
                setFormData((prev) => ({
                  ...prev,
                  specs: { ...prev.specs!, tds: e.target.value },
                }))
              }
              placeholder="Up to 2000 ppm inlet"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="power">Power Consumption</Label>
            <Input
              id="power"
              value={formData.specs?.power}
              onChange={(e) =>
                setFormData((prev) => ({
                  ...prev,
                  specs: { ...prev.specs!, power: e.target.value },
                }))
              }
              placeholder="30-50W"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="warranty">Warranty</Label>
            <Input
              id="warranty"
              value={formData.specs?.warranty}
              onChange={(e) =>
                setFormData((prev) => ({
                  ...prev,
                  specs: { ...prev.specs!, warranty: e.target.value },
                }))
              }
              placeholder="2 Years"
            />
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      {/* Page header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-serif font-bold text-foreground">Products</h1>
          <p className="text-muted-foreground">Manage your water purifier inventory</p>
        </div>
        <Button onClick={() => { resetForm(); setIsAddDialogOpen(true); }}>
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
                        <DropdownMenuItem onClick={() => openViewDialog(product)}>
                          <Eye className="h-4 w-4 mr-2" />
                          View Details
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => openEditDialog(product)}>
                          <Edit className="h-4 w-4 mr-2" />
                          Edit Product
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem
                          className="text-destructive"
                          onClick={() => openDeleteDialog(product)}
                        >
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

      {/* Add Product Dialog */}
      <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
        <DialogContent className="max-w-3xl">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Plus className="h-5 w-5" />
              Add New Product
            </DialogTitle>
            <DialogDescription>
              Fill in the details below to add a new water purifier to your inventory.
            </DialogDescription>
          </DialogHeader>
          <ProductFormFields />
          <DialogFooter className="mt-4">
            <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleAddProduct} disabled={!formData.name || !formData.tagline}>
              <Save className="h-4 w-4 mr-2" />
              Add Product
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Edit Product Dialog */}
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent className="max-w-3xl">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Edit className="h-5 w-5" />
              Edit Product
            </DialogTitle>
            <DialogDescription>
              Update the product details below. Changes will be saved immediately.
            </DialogDescription>
          </DialogHeader>
          <ProductFormFields />
          <DialogFooter className="mt-4">
            <Button variant="outline" onClick={() => setIsEditDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleEditProduct}>
              <Save className="h-4 w-4 mr-2" />
              Save Changes
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* View Product Dialog */}
      <Dialog open={isViewDialogOpen} onOpenChange={setIsViewDialogOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Product Details</DialogTitle>
          </DialogHeader>
          {selectedProduct && (
            <div className="space-y-6 max-h-[70vh] overflow-y-auto">
              <div className="flex gap-4">
                <div className="relative h-40 w-40 rounded-lg overflow-hidden bg-muted flex-shrink-0">
                  <Image
                    src={selectedProduct.image}
                    alt={selectedProduct.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <h3 className="text-xl font-bold text-foreground">{selectedProduct.name}</h3>
                    <Badge>{selectedProduct.badge}</Badge>
                  </div>
                  <p className="text-muted-foreground">{selectedProduct.tagline}</p>
                  <div className="flex items-center gap-2">
                    <span className="text-2xl font-bold text-primary">
                      ₹{selectedProduct.price.toLocaleString()}
                    </span>
                    <span className="text-sm text-muted-foreground line-through">
                      ₹{selectedProduct.originalPrice.toLocaleString()}
                    </span>
                  </div>
                  <div className="flex gap-2">
                    <Badge variant="outline">{selectedProduct.category}</Badge>
                    <Badge
                      variant={selectedProduct.status === "Active" ? "default" : "destructive"}
                      className={selectedProduct.status === "Active" ? "bg-green-100 text-green-700" : ""}
                    >
                      {selectedProduct.status}
                    </Badge>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="font-semibold mb-2 text-foreground">Description</h4>
                <p className="text-sm text-muted-foreground">{selectedProduct.description}</p>
              </div>

              <div>
                <h4 className="font-semibold mb-2 text-foreground">Features</h4>
                <ul className="grid gap-1">
                  {selectedProduct.features.map((feature) => (
                    <li key={feature.id} className="text-sm text-muted-foreground flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                      {feature.text}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="font-semibold mb-2 text-foreground">Technical Specifications</h4>
                <div className="grid grid-cols-2 gap-2 text-sm">
                  <div className="flex justify-between p-2 bg-muted rounded">
                    <span className="text-muted-foreground">Technology</span>
                    <span className="font-medium text-foreground">{selectedProduct.specs.technology}</span>
                  </div>
                  <div className="flex justify-between p-2 bg-muted rounded">
                    <span className="text-muted-foreground">Stages</span>
                    <span className="font-medium text-foreground">{selectedProduct.specs.stages}</span>
                  </div>
                  <div className="flex justify-between p-2 bg-muted rounded">
                    <span className="text-muted-foreground">Capacity</span>
                    <span className="font-medium text-foreground">{selectedProduct.specs.capacity}</span>
                  </div>
                  <div className="flex justify-between p-2 bg-muted rounded">
                    <span className="text-muted-foreground">Storage</span>
                    <span className="font-medium text-foreground">{selectedProduct.specs.storage}</span>
                  </div>
                  <div className="flex justify-between p-2 bg-muted rounded">
                    <span className="text-muted-foreground">TDS Range</span>
                    <span className="font-medium text-foreground">{selectedProduct.specs.tds}</span>
                  </div>
                  <div className="flex justify-between p-2 bg-muted rounded">
                    <span className="text-muted-foreground">Power</span>
                    <span className="font-medium text-foreground">{selectedProduct.specs.power}</span>
                  </div>
                  <div className="flex justify-between p-2 bg-muted rounded col-span-2">
                    <span className="text-muted-foreground">Warranty</span>
                    <span className="font-medium text-foreground">{selectedProduct.specs.warranty}</span>
                  </div>
                </div>
              </div>

              <div className="flex gap-4 text-sm">
                <div>
                  <span className="text-muted-foreground">Stock: </span>
                  <span className="font-medium text-foreground">{selectedProduct.stock} units</span>
                </div>
                <div>
                  <span className="text-muted-foreground">Sales: </span>
                  <span className="font-medium text-foreground">{selectedProduct.sales} units</span>
                </div>
              </div>
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsViewDialogOpen(false)}>
              Close
            </Button>
            <Button
              onClick={() => {
                setIsViewDialogOpen(false);
                if (selectedProduct) openEditDialog(selectedProduct);
              }}
            >
              <Edit className="h-4 w-4 mr-2" />
              Edit Product
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <Dialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="text-destructive">Delete Product</DialogTitle>
            <DialogDescription>
              Are you sure you want to delete{" "}
              <span className="font-semibold">{selectedProduct?.name}</span>? This action cannot be
              undone.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsDeleteDialogOpen(false)}>
              Cancel
            </Button>
            <Button variant="destructive" onClick={handleDeleteProduct}>
              <Trash2 className="h-4 w-4 mr-2" />
              Delete Product
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
