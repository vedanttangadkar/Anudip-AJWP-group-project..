"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Star, Quote } from "lucide-react"

const testimonials = [
  {
    name: "Priya Sharma",
    role: "Homemaker",
    location: "Mumbai",
    rating: 5,
    content: "The best investment for my family's health. The water tastes so pure and the service team is incredibly responsive. Highly recommend Oxipure to everyone!",
    avatar: "PS",
  },
  {
    name: "Rajesh Kumar",
    role: "Business Owner",
    location: "Delhi",
    rating: 5,
    content: "We installed Oxipure Pro in our office and the difference is remarkable. The commercial-grade purifier handles our needs perfectly. Great product!",
    avatar: "RK",
  },
  {
    name: "Anita Desai",
    role: "Doctor",
    location: "Bangalore",
    rating: 5,
    content: "As a healthcare professional, I understand the importance of pure water. Oxipure delivers on its promise of 99.9% purity. Excellent quality!",
    avatar: "AD",
  },
]

export function TestimonialsSection() {
  return (
    <section className="py-24 bg-muted/30">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full border border-primary/20 mb-6">
            <Quote className="h-4 w-4 text-primary" />
            <span className="text-sm font-medium text-primary">Testimonials</span>
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-foreground mb-6 text-balance">
            What Our Customers Say
          </h2>
          <p className="text-lg text-muted-foreground">
            Join thousands of satisfied customers who trust Oxipure for their water purification needs.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <Card key={testimonial.name} className="bg-card border-border/50 hover:shadow-lg transition-shadow duration-300">
              <CardContent className="p-8">
                {/* Quote Icon */}
                <Quote className="h-10 w-10 text-primary/20 mb-4" />
                
                {/* Rating */}
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                
                {/* Content */}
                <p className="text-muted-foreground leading-relaxed mb-6">
                  {`"${testimonial.content}"`}
                </p>
                
                {/* Author */}
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary font-semibold">
                    {testimonial.avatar}
                  </div>
                  <div>
                    <div className="font-semibold text-foreground">{testimonial.name}</div>
                    <div className="text-sm text-muted-foreground">{testimonial.role}, {testimonial.location}</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Stats */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 p-8 bg-card rounded-2xl border border-border/50">
          <div className="text-center">
            <div className="text-4xl font-bold text-primary mb-1">4.9</div>
            <div className="text-sm text-muted-foreground">Average Rating</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-primary mb-1">15K+</div>
            <div className="text-sm text-muted-foreground">Reviews</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-primary mb-1">98%</div>
            <div className="text-sm text-muted-foreground">Recommend Us</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-primary mb-1">24/7</div>
            <div className="text-sm text-muted-foreground">Support</div>
          </div>
        </div>
      </div>
    </section>
  )
}
