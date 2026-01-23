"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight, Droplets, Shield, Leaf } from "lucide-react"

export function HeroSection() {
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary/10 via-background to-background" />
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 left-0 w-64 h-64 bg-accent/5 rounded-full blur-3xl" />
      
      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Content */}
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full border border-primary/20">
              <Droplets className="h-4 w-4 text-primary" />
              <span className="text-sm font-medium text-primary">Premium Water Purification</span>
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-foreground leading-tight text-balance">
              Pure Water,{" "}
              <span className="text-primary">Healthier</span>{" "}
              Living
            </h1>
            
            <p className="text-lg text-muted-foreground max-w-xl leading-relaxed">
              Experience the difference of crystal-clear, purified water with Oxipure&apos;s 
              advanced filtration technology. Trusted by over 50,000 families across the nation.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground gap-2 h-14 px-8 text-base">
                Explore Products
                <ArrowRight className="h-5 w-5" />
              </Button>
              <Button size="lg" variant="outline" className="h-14 px-8 text-base border-border hover:bg-muted bg-transparent">
                Book Free Demo
              </Button>
            </div>
            
            {/* Trust Indicators */}
            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-border/50">
              <div className="text-center">
                <div className="text-3xl font-bold text-foreground">50K+</div>
                <div className="text-sm text-muted-foreground">Happy Customers</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-foreground">99.9%</div>
                <div className="text-sm text-muted-foreground">Pure Water</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-foreground">15+</div>
                <div className="text-sm text-muted-foreground">Years Experience</div>
              </div>
            </div>
          </div>
          
          {/* Visual Element */}
          <div className="relative">
            <div className="relative aspect-square max-w-lg mx-auto">
              {/* Main Circle */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20 rounded-full animate-pulse" />
              <div className="absolute inset-4 bg-gradient-to-br from-primary/30 to-accent/30 rounded-full" />
              <div className="absolute inset-8 bg-card rounded-full shadow-2xl flex items-center justify-center">
                <div className="text-center p-8">
                  <Droplets className="h-20 w-20 text-primary mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-foreground mb-2">Advanced RO+UV+UF</h3>
                  <p className="text-sm text-muted-foreground">7-Stage Purification</p>
                </div>
              </div>
              
              {/* Floating Elements */}
              <div className="absolute -top-4 left-1/4 bg-card p-4 rounded-xl shadow-lg border border-border/50">
                <Shield className="h-6 w-6 text-primary mb-1" />
                <div className="text-xs font-medium text-foreground">100% Safe</div>
              </div>
              <div className="absolute -bottom-4 right-1/4 bg-card p-4 rounded-xl shadow-lg border border-border/50">
                <Leaf className="h-6 w-6 text-primary mb-1" />
                <div className="text-xs font-medium text-foreground">Eco Friendly</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
