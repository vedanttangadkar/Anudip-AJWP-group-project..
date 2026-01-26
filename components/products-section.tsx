"use client";

import { useState } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Check, Star, Droplets, Zap, Shield, Gauge, ChevronLeft, ChevronRight } from "lucide-react";

const products = [
  // Original Products
  {
    name: "Oxipure Classic",
    tagline: "RO + UV + TDS Alkaline",
    price: "₹14,999",
    originalPrice: "₹18,999",
    image: "/products/oxipure-classic.jpeg",
    features: [
      "RO + UV + TDS Technology",
      "Alkaline Water Output",
      "7-Stage Purification",
      "10L Storage Tank",
      "ISO 9001:2015 Certified",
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
    badge: "Best Seller",
    rating: 4.9,
    reviews: 2340,
  },
  {
    name: "Aqua Nine N302",
    tagline: "Modern Design with Smart LED",
    price: "₹16,999",
    originalPrice: "₹21,999",
    image: "/products/aqua-nine.jpeg",
    features: [
      "Digital LED Display",
      "Invisible Screw Design",
      "Heavy Food Grade Cabinet",
      "10L Large Storage Tank",
      "Easy Service & Installation",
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
    badge: "Premium",
    rating: 4.8,
    reviews: 1560,
  },
  {
    name: "Aqua 2090",
    tagline: "Next Generation Technology",
    price: "₹19,999",
    originalPrice: "₹24,999",
    image: "/products/aqua-2090.jpeg",
    features: [
      "Quality Filter System",
      "ATC Mineral Technology",
      "Dust Proof Cabinet",
      "Smart LED Indicators",
      "Food Grade ABS Body",
    ],
    specs: {
      technology: "RO + UV + Mineralizer",
      stages: "8-Stage Purification",
      capacity: "15 L/hour",
      storage: "12L Tank",
      tds: "Up to 2000 ppm inlet",
      power: "40W",
      warranty: "3 Years",
    },
    badge: "New",
    rating: 4.9,
    reviews: 890,
  },
  {
    name: "Aqua AAJ UTC",
    tagline: "Designed for Pure Excellency",
    price: "₹22,999",
    originalPrice: "₹28,999",
    image: "/products/aqua-aaj-utc.jpeg",
    features: [
      "7-Stage Purification Systems",
      "Exclusive Cabinets",
      "Storage Tank (Optional)",
      "Black & White Variants",
      "Premium Build Quality",
    ],
    specs: {
      technology: "RO + UV + UF + TDS",
      stages: "7-Stage Purification",
      capacity: "12 L/hour",
      storage: "10L Tank",
      tds: "Up to 1800 ppm inlet",
      power: "35W",
      warranty: "2 Years",
    },
    badge: "Premium",
    rating: 4.7,
    reviews: 1230,
  },
  {
    name: "Aqua Blinz",
    tagline: "Trust Our Purity",
    price: "₹17,999",
    originalPrice: "₹22,999",
    image: "/products/aqua-blinz.jpeg",
    features: [
      "Triple Power Technology",
      "Zinc + Copper + Alkaline",
      "LED Indicator Display",
      "5-Stage Technology",
      "TDS Removal System",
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
    badge: "Value Pick",
    rating: 4.6,
    reviews: 2100,
  },
  {
    name: "Aqua 9090",
    tagline: "Trendy & Classic Design",
    price: "₹15,999",
    originalPrice: "₹19,999",
    image: "/products/aqua-9090.jpeg",
    features: [
      "Smart LED Display",
      "Classic Design",
      "Quality Filter System",
      "Food Grade Materials",
      "Easy Maintenance",
    ],
    specs: {
      technology: "RO + UV + UF",
      stages: "6-Stage Purification",
      capacity: "10 L/hour",
      storage: "9L Tank",
      tds: "Up to 1500 ppm inlet",
      power: "30W",
      warranty: "2 Years",
    },
    badge: "Popular",
    rating: 4.5,
    reviews: 1870,
  },
  {
    name: "Star X Royal Plus",
    tagline: "Surety of Purity",
    price: "₹24,999",
    originalPrice: "₹32,999",
    image: "/products/star-x-royal.jpeg",
    features: [
      "Zinc + Copper + Alkaline",
      "Transparent Top Design",
      "Reverse Osmosis System",
      "ISO 9001:2015 Certified",
      "RO + UV + UF + TDS",
    ],
    specs: {
      technology: "RO + UV + UF + TDS + Alkaline",
      stages: "8-Stage Purification",
      capacity: "15 L/hour",
      storage: "12L Tank",
      tds: "Up to 2000 ppm inlet",
      power: "45W",
      warranty: "3 Years",
    },
    badge: "Premium",
    rating: 4.9,
    reviews: 1450,
  },
  {
    name: "Purofic Copper",
    tagline: "Order in Bulk - Great Pricing",
    price: "₹21,999",
    originalPrice: "₹27,999",
    image: "/products/purofic.jpeg",
    features: [
      "Smart LED Indicators",
      "Elegant Water Tap",
      "Scratch Proof Bottom",
      "Active Copper + Zinc",
      "RO + UV Double Protection",
    ],
    specs: {
      technology: "RO + UV + Copper + Zinc",
      stages: "7-Stage Purification",
      capacity: "12 L/hour",
      storage: "10L Tank",
      tds: "Up to 1800 ppm inlet",
      power: "35W",
      warranty: "2 Years",
    },
    badge: "Bulk Deals",
    rating: 4.8,
    reviews: 980,
  },
  // New Products
  {
    name: "Commercial R.O. Plant",
    tagline: "RO 50 LPH - Reverse Osmosis System",
    price: "₹45,999",
    originalPrice: "₹55,999",
    image: "/products/commercial-ro-plant.jpeg",
    features: [
      "50 LPH High Capacity Output",
      "5-Stage Control System",
      "Industrial Grade Filtration",
      "Heavy Duty Construction",
      "Ideal for Offices & Restaurants",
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
    badge: "Commercial",
    rating: 4.9,
    reviews: 890,
  },
  {
    name: "Purosis Premium Silver",
    tagline: "A 21st-century symbol of sophistication",
    price: "₹24,999",
    originalPrice: "₹32,999",
    image: "/products/purosis-premium-silver.jpeg",
    features: [
      "RO + ALK Alkaline Technology",
      "Premium Silver Finish",
      "Redefining Purity Design",
      "LED Indicator Panel",
      "Sleek Modern Aesthetics",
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
    badge: "Premium",
    rating: 4.9,
    reviews: 1560,
  },
  {
    name: "Aquafresh Regal Copper",
    tagline: "Copper Technology for Health",
    price: "₹18,999",
    originalPrice: "₹24,999",
    image: "/products/aquafresh-copper.jpeg",
    features: [
      "Active Copper Technology",
      "Alkaline Water Output",
      "Elegant White Design",
      "Multi-Stage Filtration",
      "Touch Panel Controls",
    ],
    specs: {
      technology: "RO + UV + Copper",
      stages: "7-Stage Purification",
      capacity: "10 L/hour",
      storage: "10L Tank",
      tds: "Up to 1800 ppm inlet",
      power: "30W",
      warranty: "2 Years",
    },
    badge: "Popular",
    rating: 4.7,
    reviews: 2340,
  },
  {
    name: "Aqua Blinz LED",
    tagline: "Triple Power Technology - Trust Our Purity",
    price: "₹17,999",
    originalPrice: "₹22,999",
    image: "/products/aqua-blinz-led.jpeg",
    features: [
      "Triple Power Technology",
      "3-in-1 Copper + Alkaline",
      "Smart LED Display Panel",
      "Modern Dark Design",
      "Touch Button Controls",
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
    badge: "Best Seller",
    rating: 4.8,
    reviews: 2100,
  },
  {
    name: "Aqua Mars Black",
    tagline: "Modern Design - Reverse Osmosis System",
    price: "₹19,999",
    originalPrice: "₹25,999",
    image: "/products/aqua-mars-black.jpeg",
    features: [
      "Unbreakable Cabinet",
      "10 Ltr. Detachable Tank",
      "Modern Black Design",
      "High Build Quality",
      "New Look Aesthetics",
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
    badge: "New",
    rating: 4.8,
    reviews: 1230,
  },
  {
    name: "Regal Copper Premium",
    tagline: "Premium Copper Water Purifier",
    price: "₹21,999",
    originalPrice: "₹28,999",
    image: "/products/regal-copper.jpeg",
    features: [
      "Active Copper Technology",
      "Alkaline Water Output",
      "Premium Black & Copper Design",
      "Multi-Stage Filtration",
      "Smart Touch Controls",
    ],
    specs: {
      technology: "RO + UV + Copper + Alkaline",
      stages: "7-Stage Purification",
      capacity: "12 L/hour",
      storage: "10L Tank",
      tds: "Up to 2000 ppm inlet",
      power: "35W",
      warranty: "2 Years",
    },
    badge: "Premium",
    rating: 4.9,
    reviews: 1450,
  },
  {
    name: "Tejas NEXLin",
    tagline: "Zinc + Copper + Alkaline Technology",
    price: "₹28,999",
    originalPrice: "₹36,999",
    image: "/products/tejas-nexlin.jpeg",
    features: [
      "Visible Filtration System",
      "Zinc + Copper + Alkaline",
      "LED Display Panel",
      "Premium Black Design",
      "Advanced Purification",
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
    badge: "Premium",
    rating: 4.9,
    reviews: 980,
  },
  {
    name: "Purosis Puro Pink",
    tagline: "A blend of purity and care - Perfect gift for family",
    price: "₹22,999",
    originalPrice: "₹29,999",
    image: "/products/purosis-puro-pink.jpeg",
    features: [
      "RO + ALK Alkaline Technology",
      "Elegant Pink Finish",
      "Redefining Purity Design",
      "Perfect Family Gift",
      "Lifetime Hydration Bliss",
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
    badge: "Special",
    rating: 4.8,
    reviews: 1870,
  },
];

type Product = (typeof products)[number];

export function ProductsSection() {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [currentPage, setCurrentPage] = useState(0);
  const productsPerPage = 4;
  const totalPages = Math.ceil(products.length / productsPerPage);

  const currentProducts = products.slice(
    currentPage * productsPerPage,
    (currentPage + 1) * productsPerPage
  );

  return (
    <section id="products" className="py-24 bg-muted/30">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full border border-primary/20 mb-6">
            <Droplets className="h-4 w-4 text-primary" />
            <span className="text-sm font-medium text-primary">Our Products</span>
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-foreground mb-6 text-balance">
            Premium Water Purifiers for Every Need
          </h2>
          <p className="text-lg text-muted-foreground">
            Choose from our range of advanced water purification systems with RO, UV, UF technology 
            delivering 10-15 L/hour output and up to 95% TDS rejection.
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {currentProducts.map((product) => (
            <Card
              key={product.name}
              className="group relative overflow-hidden bg-card border-border/50 hover:border-primary/50 transition-all duration-300 hover:shadow-xl"
            >
              <CardContent className="p-5">
                {/* Badge */}
                <Badge
                  className={`absolute top-3 right-3 ${
                    product.badge === "Best Seller"
                      ? "bg-amber-500"
                      : product.badge === "Premium"
                        ? "bg-primary"
                        : product.badge === "New"
                          ? "bg-green-500"
                          : "bg-secondary text-secondary-foreground"
                  } text-white`}
                >
                  {product.badge}
                </Badge>

                {/* Product Image */}
                <div className="relative h-48 mb-4 flex items-center justify-center bg-muted/50 rounded-xl overflow-hidden">
                  <Image
                    src={product.image || "/placeholder.svg"}
                    alt={product.name}
                    fill
                    className="object-contain p-2 group-hover:scale-105 transition-transform duration-300"
                  />
                </div>

                {/* Product Info */}
                <div className="space-y-3">
                  <div>
                    <h3 className="text-lg font-semibold text-foreground mb-0.5">
                      {product.name}
                    </h3>
                    <p className="text-xs text-muted-foreground">{product.tagline}</p>
                    <div className="flex items-center gap-2 mt-1.5">
                      <div className="flex items-center gap-1">
                        <Star className="h-3.5 w-3.5 fill-yellow-400 text-yellow-400" />
                        <span className="text-sm font-medium text-foreground">
                          {product.rating}
                        </span>
                      </div>
                      <span className="text-xs text-muted-foreground">
                        ({product.reviews} reviews)
                      </span>
                    </div>
                  </div>

                  {/* Features */}
                  <ul className="space-y-1.5">
                    {product.features.slice(0, 3).map((feature) => (
                      <li
                        key={feature}
                        className="flex items-center gap-2 text-xs text-muted-foreground"
                      >
                        <Check className="h-3 w-3 text-primary flex-shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>

                  {/* Price */}
                  <div className="flex items-baseline gap-2 pt-3 border-t border-border/50">
                    <span className="text-xl font-bold text-foreground">
                      {product.price}
                    </span>
                    <span className="text-xs text-muted-foreground line-through">
                      {product.originalPrice}
                    </span>
                  </div>

                  {/* CTA */}
                  <Button
                    className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
                    size="sm"
                    onClick={() => setSelectedProduct(product)}
                  >
                    View Details
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-center gap-4 mt-10">
          <Button
            variant="outline"
            size="icon"
            onClick={() => setCurrentPage((p) => Math.max(0, p - 1))}
            disabled={currentPage === 0}
            className="bg-transparent"
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <div className="flex items-center gap-2">
            {Array.from({ length: totalPages }).map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentPage(i)}
                className={`w-2.5 h-2.5 rounded-full transition-all ${
                  currentPage === i
                    ? "bg-primary w-6"
                    : "bg-muted-foreground/30 hover:bg-muted-foreground/50"
                }`}
              />
            ))}
          </div>
          <Button
            variant="outline"
            size="icon"
            onClick={() => setCurrentPage((p) => Math.min(totalPages - 1, p + 1))}
            disabled={currentPage === totalPages - 1}
            className="bg-transparent"
          >
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>

        {/* Product Detail Modal */}
        <Dialog
          open={!!selectedProduct}
          onOpenChange={() => setSelectedProduct(null)}
        >
          <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
            {selectedProduct && (
              <>
                <DialogHeader>
                  <DialogTitle className="font-serif text-2xl">
                    {selectedProduct.name}
                  </DialogTitle>
                  <DialogDescription>{selectedProduct.tagline}</DialogDescription>
                </DialogHeader>
                <div className="grid md:grid-cols-2 gap-6 mt-4">
                  {/* Image */}
                  <div className="relative h-64 md:h-80 bg-muted/50 rounded-xl overflow-hidden">
                    <Image
                      src={selectedProduct.image || "/placeholder.svg"}
                      alt={selectedProduct.name}
                      fill
                      className="object-contain p-4"
                    />
                  </div>

                  {/* Details */}
                  <div className="space-y-4">
                    <div className="flex items-center gap-3">
                      <div className="flex items-center gap-1">
                        <Star className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                        <span className="font-semibold">{selectedProduct.rating}</span>
                      </div>
                      <span className="text-muted-foreground">
                        ({selectedProduct.reviews} reviews)
                      </span>
                      <Badge>{selectedProduct.badge}</Badge>
                    </div>

                    <div className="flex items-baseline gap-3">
                      <span className="text-3xl font-bold text-primary">
                        {selectedProduct.price}
                      </span>
                      <span className="text-lg text-muted-foreground line-through">
                        {selectedProduct.originalPrice}
                      </span>
                      <Badge variant="secondary" className="bg-green-100 text-green-700">
                        Save{" "}
                        {Math.round(
                          ((parseInt(selectedProduct.originalPrice.replace(/[₹,]/g, "")) -
                            parseInt(selectedProduct.price.replace(/[₹,]/g, ""))) /
                            parseInt(selectedProduct.originalPrice.replace(/[₹,]/g, ""))) *
                            100
                        )}
                        %
                      </Badge>
                    </div>

                    {/* Features */}
                    <div>
                      <h4 className="font-semibold mb-2">Key Features</h4>
                      <ul className="space-y-2">
                        {selectedProduct.features.map((feature) => (
                          <li
                            key={feature}
                            className="flex items-center gap-2 text-sm"
                          >
                            <Check className="h-4 w-4 text-primary" />
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                {/* Specifications */}
                <div className="mt-6 pt-6 border-t border-border">
                  <h4 className="font-semibold mb-4">Technical Specifications</h4>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="bg-muted/50 rounded-lg p-3 text-center">
                      <Zap className="h-5 w-5 text-primary mx-auto mb-1" />
                      <p className="text-xs text-muted-foreground">Technology</p>
                      <p className="text-sm font-medium">{selectedProduct.specs.technology}</p>
                    </div>
                    <div className="bg-muted/50 rounded-lg p-3 text-center">
                      <Gauge className="h-5 w-5 text-primary mx-auto mb-1" />
                      <p className="text-xs text-muted-foreground">Capacity</p>
                      <p className="text-sm font-medium">{selectedProduct.specs.capacity}</p>
                    </div>
                    <div className="bg-muted/50 rounded-lg p-3 text-center">
                      <Droplets className="h-5 w-5 text-primary mx-auto mb-1" />
                      <p className="text-xs text-muted-foreground">Storage</p>
                      <p className="text-sm font-medium">{selectedProduct.specs.storage}</p>
                    </div>
                    <div className="bg-muted/50 rounded-lg p-3 text-center">
                      <Shield className="h-5 w-5 text-primary mx-auto mb-1" />
                      <p className="text-xs text-muted-foreground">Warranty</p>
                      <p className="text-sm font-medium">{selectedProduct.specs.warranty}</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-4 mt-4">
                    <div className="text-center p-3 bg-muted/30 rounded-lg">
                      <p className="text-xs text-muted-foreground">Max TDS Input</p>
                      <p className="font-medium">{selectedProduct.specs.tds}</p>
                    </div>
                    <div className="text-center p-3 bg-muted/30 rounded-lg">
                      <p className="text-xs text-muted-foreground">Power</p>
                      <p className="font-medium">{selectedProduct.specs.power}</p>
                    </div>
                    <div className="text-center p-3 bg-muted/30 rounded-lg">
                      <p className="text-xs text-muted-foreground">Stages</p>
                      <p className="font-medium">{selectedProduct.specs.stages}</p>
                    </div>
                  </div>
                </div>

                {/* CTA */}
                <div className="flex flex-col sm:flex-row gap-3 mt-6">
                  <Button className="flex-1" size="lg">
                    Buy Now
                  </Button>
                  <Button variant="outline" className="flex-1 bg-transparent" size="lg">
                    Request Demo
                  </Button>
                </div>
              </>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </section>
  );
}
