"use client"

import Link from "next/link";
import { Star, Zap, TrendingUp, Code, Camera, Palette, Shield } from "lucide-react";
import { HeroSlider } from "@/components/hero-slider" // Assuming components are in a 'components' folder

export default function Home() {
  const features = [
    {
      title: "Ecommerce Marketing",
      description: "Boost your online sales with tailored e-commerce marketing strategies that drive conversions.",
      icon: TrendingUp,
    },
    {
      title: "Digital Marketing",
      description: "Enhance your online presence with data-driven digital marketing campaigns that deliver results.",
      icon: Zap,
    },
    {
      title: "Web Development",
      description: "Create responsive, user-friendly websites that captivate and engage your target audience.",
      icon: Code,
    },
    {
      title: "Product Photography",
      description: "Showcase your products with professional photography that highlights quality and detail.",
      icon: Camera,
    },
    {
      title: "Graphics & Video Editing",
      description: "Elevate your brand with visually stunning graphic designs and engaging video content.",
      icon: Palette,
    },
    {
      title: "Legal Services",
      description: "Secure your business with comprehensive legal services tailored to your specific needs.",
      icon: Shield,
    },
  ]

  const testimonials = [
    {
      name: "Rajesh Kumar",
      company: "Kumar Enterprises",
      text: "Optiwise transformed our inventory management. We've seen a 40% increase in efficiency!",
      rating: 5,
    },
    {
      name: "Priya Sharma",
      company: "Sharma Fashion Co.",
      text: "The automation features saved us countless hours. Highly recommended for any ecommerce business.",
      rating: 5,
    },
  ]

  return (
    <main>
      <HeroSlider />

      {/* Industry Experience Section */}
      <section className="section-padding bg-background">
        <div className="container-max">
          <div className="mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-2 text-balance">
              Our Industry Experience{" "}
              <span className="bg-accent/10 text-accent px-4 py-2 rounded-lg">and Solutions.</span>
            </h2>
            <p className="text-muted-foreground text-lg">Trusted by hundreds of ecommerce businesses across India</p>
          </div>

          {/* Features Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, i) => {
              const IconComponent = feature.icon
              return (
                <div
                  key={i}
                  className="bg-card border border-border p-8 rounded-lg hover:shadow-lg hover:border-primary/30 transition-all duration-300 group"
                >
                  <div className="mb-4 inline-block p-3 bg-primary/10 rounded-lg group-hover:bg-primary/20 transition-colors duration-300">
                    <IconComponent size={24} className="text-primary" />
                  </div>
                  <h3 className="text-xl font-bold mb-3 text-foreground">{feature.title}</h3>
                  <p className="text-muted-foreground text-sm mb-4 leading-relaxed">{feature.description}</p>
                  <a
                    href="/services"
                    className="text-primary font-semibold text-sm hover:opacity-80 transition-colors duration-200"
                  >
                    Learn More →
                  </a>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* About Brief Section */}
      <section className="section-padding bg-secondary/30">
        <div className="container-max grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-foreground">About Optiwise</h2>
            <p className="text-muted-foreground mb-4 leading-relaxed">
              Optiwise is an AI-powered platform designed to revolutionize ecommerce operations. We help sellers
              streamline product cataloging, manage inventory efficiently, automate sales processes, and execute
              data-driven digital marketing campaigns.
            </p>
            <p className="text-muted-foreground mb-8 leading-relaxed">
              With integrations across major ecommerce platforms like Amazon, Flipkart, Myntra, and more, Optiwise
              empowers businesses to scale faster and smarter.
            </p> 
            <Link
              href="/about"
              className="inline-block px-8 py-3 bg-primary text-white rounded-lg font-semibold hover:opacity-90 transition-all duration-300 hover:shadow-lg"
            >
              Learn More
            </Link>
          </div>
          <div className="bg-gradient-to-br from-primary to-blue-600 rounded-lg h-80 flex items-center justify-center text-white text-center shadow-lg">
            <div>
              <div className="text-6xl font-bold mb-2">500+</div>
              <p className="text-lg font-medium">Active Businesses</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="section-padding bg-background">
        <div className="container-max">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-foreground">What Our Clients Say</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {testimonials.map((testimonial, i) => (
              <div
                key={i}
                className="bg-card border border-border p-8 rounded-lg hover:shadow-lg transition-all duration-300"
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, j) => (
                    <Star key={j} size={18} className="fill-accent text-accent" />
                  ))}
                </div>
                <p className="text-foreground mb-6 italic leading-relaxed">"{testimonial.text}"</p>
                <div>
                  <p className="font-bold text-foreground">{testimonial.name}</p>
                  <p className="text-sm text-muted-foreground">{testimonial.company}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-gradient-to-r from-primary to-blue-600 text-white">
        <div className="container-max text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">Get Started Today with Optiwise</h2>
          <p className="text-lg mb-8 opacity-90">Transform your ecommerce business with our AI-powered solutions</p>
          <Link
            href="/contact"
            className="inline-block px-8 py-3 bg-white text-primary rounded-lg font-bold hover:shadow-lg transition-all duration-300 hover:scale-105"
          >
            Start Your Free Trial
          </Link>
        </div>
      </section>
    </main>
  )
}
