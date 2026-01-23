"use client"

import { Droplets, Shield, Leaf, Zap, Award, HeartPulse } from "lucide-react"

const features = [
  {
    icon: Droplets,
    title: "7-Stage Purification",
    description: "Multi-layer filtration system removes 99.9% of contaminants, bacteria, and viruses.",
  },
  {
    icon: Shield,
    title: "TDS Controller",
    description: "Smart TDS management retains essential minerals while removing harmful substances.",
  },
  {
    icon: Leaf,
    title: "Eco-Friendly",
    description: "Energy-efficient design with minimal water wastage and recyclable components.",
  },
  {
    icon: Zap,
    title: "Smart Technology",
    description: "IoT-enabled purifiers with real-time monitoring and filter change alerts.",
  },
  {
    icon: Award,
    title: "Certified Quality",
    description: "ISO certified manufacturing with BIS approved products meeting global standards.",
  },
  {
    icon: HeartPulse,
    title: "Health First",
    description: "Mineral enrichment technology ensures every drop supports your well-being.",
  },
]

export function FeaturesSection() {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full border border-primary/20 mb-6">
            <Zap className="h-4 w-4 text-primary" />
            <span className="text-sm font-medium text-primary">Why Choose Us</span>
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-foreground mb-6 text-balance">
            Advanced Technology for Pure Water
          </h2>
          <p className="text-lg text-muted-foreground">
            Our water purifiers combine cutting-edge technology with thoughtful design 
            to deliver the purest, healthiest water for your family.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div 
              key={feature.title}
              className="group relative p-8 rounded-2xl bg-card border border-border/50 hover:border-primary/50 hover:shadow-lg transition-all duration-300"
            >
              {/* Number Badge */}
              <span className="absolute top-6 right-6 text-6xl font-bold text-muted/30 font-serif">
                {String(index + 1).padStart(2, '0')}
              </span>
              
              {/* Icon */}
              <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
                <feature.icon className="h-7 w-7 text-primary group-hover:text-primary-foreground transition-colors" />
              </div>
              
              {/* Content */}
              <h3 className="text-xl font-semibold text-foreground mb-3">{feature.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
