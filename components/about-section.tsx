"use client"

import { Award, Users, Droplets, MapPin, CheckCircle2 } from "lucide-react"

const stats = [
  { icon: Users, value: "50,000+", label: "Happy Customers" },
  { icon: Award, value: "15+", label: "Years Experience" },
  { icon: MapPin, value: "100+", label: "Service Centers" },
  { icon: Droplets, value: "99.9%", label: "Purity Guarantee" },
]

const milestones = [
  "ISO 9001:2015 Certified",
  "BIS Certified Products",
  "Green Manufacturing",
  "Award-Winning Innovation",
]

export function AboutSection() {
  return (
    <section id="about" className="py-24 bg-muted/30">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full border border-primary/20">
              <Award className="h-4 w-4 text-primary" />
              <span className="text-sm font-medium text-primary">About Oxipure</span>
            </div>

            <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-foreground leading-tight text-balance">
              Pioneering Pure Water Technology Since 2010
            </h2>

            <p className="text-lg text-muted-foreground leading-relaxed">
              Oxipure was founded with a simple mission: to provide every home and business 
              with access to pure, healthy drinking water. Over the years, we&apos;ve grown from 
              a small startup to one of India&apos;s most trusted water purification brands.
            </p>

            <p className="text-muted-foreground leading-relaxed">
              Our state-of-the-art manufacturing facility uses the latest technology to 
              produce water purifiers that meet international quality standards. We believe 
              that clean water is a fundamental right, and we&apos;re committed to making it 
              accessible to everyone.
            </p>

            {/* Milestones */}
            <div className="grid grid-cols-2 gap-4">
              {milestones.map((milestone) => (
                <div key={milestone} className="flex items-center gap-3">
                  <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0" />
                  <span className="text-sm font-medium text-foreground">{milestone}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 gap-6">
            {stats.map((stat) => (
              <div 
                key={stat.label}
                className="bg-card p-8 rounded-2xl border border-border/50 text-center hover:border-primary/50 hover:shadow-lg transition-all duration-300"
              >
                <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <stat.icon className="h-7 w-7 text-primary" />
                </div>
                <div className="text-3xl font-bold text-foreground mb-1">{stat.value}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Trust Logos */}
        <div className="mt-20 pt-12 border-t border-border/50">
          <p className="text-center text-sm text-muted-foreground mb-8">Trusted by leading organizations</p>
          <div className="flex flex-wrap justify-center items-center gap-12 opacity-60">
            {["Partner 1", "Partner 2", "Partner 3", "Partner 4", "Partner 5"].map((partner) => (
              <div key={partner} className="text-xl font-semibold text-muted-foreground hover:text-foreground transition-colors">
                {partner}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
