"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Wrench, Settings, Shield, Clock, ArrowRight, Sparkles } from "lucide-react"

const services = [
  {
    icon: Wrench,
    title: "Installation",
    description: "Professional installation by certified technicians. We ensure your purifier is set up perfectly for optimal performance.",
    features: ["Free Site Survey", "Same Day Installation", "Plumbing Included"],
  },
  {
    icon: Settings,
    title: "Maintenance",
    description: "Regular maintenance to keep your water purifier running at peak efficiency. Scheduled visits by our expert team.",
    features: ["Filter Replacement", "System Cleaning", "Performance Check"],
  },
  {
    icon: Shield,
    title: "AMC Plans",
    description: "Comprehensive Annual Maintenance Contracts with priority support and exclusive discounts on spare parts.",
    features: ["Unlimited Service Visits", "24/7 Support", "Parts Warranty"],
  },
  {
    icon: Clock,
    title: "RO Servicing",
    description: "Expert RO servicing with genuine spare parts. Quick turnaround time and quality assurance guaranteed.",
    features: ["Membrane Cleaning", "TDS Optimization", "Quality Testing"],
  },
]

export function ServicesSection() {
  return (
    <section id="services" className="py-24 bg-background">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full border border-primary/20 mb-6">
            <Sparkles className="h-4 w-4 text-primary" />
            <span className="text-sm font-medium text-primary">Our Services</span>
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-foreground mb-6 text-balance">
            Complete Water Purification Solutions
          </h2>
          <p className="text-lg text-muted-foreground">
            From installation to maintenance, we provide end-to-end services 
            to ensure your water purification system works flawlessly.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {services.map((service) => (
            <Card key={service.title} className="group bg-card border-border/50 hover:border-primary/50 transition-all duration-300 hover:shadow-lg">
              <CardContent className="p-8">
                <div className="flex gap-6">
                  {/* Icon */}
                  <div className="flex-shrink-0">
                    <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
                      <service.icon className="h-7 w-7 text-primary group-hover:text-primary-foreground transition-colors" />
                    </div>
                  </div>

                  {/* Content */}
                  <div className="space-y-4">
                    <div>
                      <h3 className="text-xl font-semibold text-foreground mb-2">{service.title}</h3>
                      <p className="text-muted-foreground leading-relaxed">{service.description}</p>
                    </div>

                    {/* Features */}
                    <div className="flex flex-wrap gap-2">
                      {service.features.map((feature) => (
                        <span 
                          key={feature}
                          className="px-3 py-1 bg-muted text-muted-foreground text-sm rounded-full"
                        >
                          {feature}
                        </span>
                      ))}
                    </div>

                    {/* Link */}
                    <Button variant="link" className="p-0 h-auto text-primary hover:text-primary/80 gap-2">
                      Learn More
                      <ArrowRight className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* CTA Banner */}
        <div className="mt-16 bg-primary rounded-2xl p-8 md:p-12 text-center">
          <h3 className="text-2xl md:text-3xl font-serif font-bold text-primary-foreground mb-4">
            Need Emergency Service?
          </h3>
          <p className="text-primary-foreground/80 mb-6 max-w-2xl mx-auto">
            Our technicians are available 24/7 for emergency repairs. 
            Get your water purifier fixed within 4 hours of your call.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary" className="bg-card text-foreground hover:bg-card/90 h-14 px-8">
              Call Now: +1 (234) 567-890
            </Button>
            <Button size="lg" variant="outline" className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground/10 h-14 px-8 bg-transparent">
              Schedule Service
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
