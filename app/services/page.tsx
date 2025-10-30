"use client"

import { useState } from "react"
import Link from "next/link"
import { ShoppingCart, Smartphone, Code, Camera, Palette, Scale, ChevronDown } from "lucide-react"

export default function Services() {
  const [expandedService, setExpandedService] = useState<number | null>(null)

  const services = [
    {
      title: "Ecommerce Marketing",
      description: "Boost your online sales with tailored e-commerce marketing strategies that drive conversions.",
      icon: ShoppingCart,
      details:
        "Our ecommerce marketing services include product listing optimization, sponsored ads management, conversion rate optimization, and strategic pricing. We help you maximize visibility across Amazon, Flipkart, Shopify, and other major platforms to drive consistent sales growth.",
    },
    {
      title: "Digital Marketing",
      description: "Enhance your online presence with data-driven digital marketing campaigns that deliver results.",
      icon: Smartphone,
      details:
        "We create comprehensive digital marketing strategies including SEO, social media marketing, email campaigns, and content marketing. Our data-driven approach ensures every campaign is optimized for maximum ROI and customer engagement.",
    },
    {
      title: "Web Development",
      description: "Create responsive, user-friendly websites that captivate and engage your target audience.",
      icon: Code,
      details:
        "From custom e-commerce websites to corporate portals, we build fast, secure, and scalable web solutions. Our team uses modern technologies to create responsive designs that work perfectly on all devices and provide excellent user experience.",
    },
    {
      title: "Product Photography",
      description: "Showcase your products with professional photography that highlights quality and detail.",
      icon: Camera,
      details:
        "Professional product photography that makes your listings stand out. We provide high-quality images, 360-degree views, lifestyle shots, and edited photos optimized for all ecommerce platforms to increase conversion rates.",
    },
    {
      title: "Graphics & Video Editing",
      description: "Elevate your brand with visually stunning graphic designs and engaging video content.",
      icon: Palette,
      details:
        "Creative design services including brand identity, social media graphics, promotional videos, and product demonstrations. Our creative team brings your vision to life with stunning visuals that engage and convert.",
    },
    {
      title: "Legal Services",
      description: "Secure your business with comprehensive legal services tailored to your specific needs.",
      icon: Scale,
      details:
        "Business registration, compliance, contract drafting, and legal consultation for ecommerce businesses. We ensure your business operates within all legal frameworks and protects your intellectual property.",
    },
  ]

  const platforms = [
    { name: "Amazon" },
    { name: "Flipkart" },
    { name: "Myntra" },
    { name: "Meesho" },
    { name: "Jiomart" },
    { name: "Nykaa" },
    { name: "Quick Commerce" },
    { name: "Shopify" },
  ]

  return (
    <main>
      {/* Hero Section */}
      <section className="section-padding bg-gradient-to-br from-primary/5 to-accent/5">
        <div className="container-max text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-foreground text-balance">Our Services</h1>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Comprehensive ecommerce solutions designed to help your business grow and succeed
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="section-padding bg-background">
        <div className="container-max">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-foreground">What We Offer</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, i) => {
              const IconComponent = service.icon
              const isExpanded = expandedService === i
              return (
                <div
                  key={i}
                  className="bg-card border border-border rounded-lg overflow-hidden hover:shadow-lg hover:border-primary/30 transition-all duration-300 group"
                >
                  <div className="p-8">
                    <div className="mb-4 inline-block p-3 bg-primary/10 rounded-lg group-hover:bg-primary/20 transition-colors duration-300">
                      <IconComponent size={28} className="text-primary" />
                    </div>
                    <h3 className="text-xl font-bold mb-3 text-foreground">{service.title}</h3>
                    <p className="text-muted-foreground mb-4 leading-relaxed">{service.description}</p>

                    <button
                      onClick={() => setExpandedService(isExpanded ? null : i)}
                      className="flex items-center gap-2 text-primary font-semibold hover:opacity-80 transition-colors duration-200"
                    >
                      Learn More
                      <ChevronDown
                        size={18}
                        className={`transition-transform duration-300 ${isExpanded ? "rotate-180" : ""}`}
                      />
                    </button>
                  </div>

                  {/* Expandable Details */}
                  {isExpanded && (
                    <div className="px-8 pb-8 border-t border-border bg-secondary/20 animate-in fade-in slide-in-from-top-2 duration-300">
                      <p className="text-muted-foreground leading-relaxed mb-4">{service.details}</p>
                      <Link
                        href="/contact"
                        className="inline-block px-6 py-2 bg-primary text-white rounded-lg font-semibold hover:opacity-90 transition-all duration-300"
                      >
                        Get Started
                      </Link>
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Platforms Section */}
      <section className="section-padding bg-secondary/30">
        <div className="container-max">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">Ecommerce Platforms We Support</h2>
          <p className="text-muted-foreground mb-12 text-lg">
            Seamlessly integrate with your favorite ecommerce platforms
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {platforms.map((platform, i) => (
              <div
                key={i}
                className="bg-card border border-border p-6 rounded-lg text-center hover:shadow-lg hover:border-primary/30 transition-all duration-300 group"
              >
                <p className="font-semibold text-foreground group-hover:text-primary transition-colors duration-200">
                  {platform.name}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-gradient-to-r from-primary to-blue-600 text-white">
        <div className="container-max text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">Ready to Get Started?</h2>
          <p className="text-lg mb-8 opacity-90">Let's discuss which services are right for your business</p>
          <Link
            href="/contact"
            className="inline-block px-8 py-3 bg-white text-primary rounded-lg font-bold hover:shadow-lg transition-all duration-300 hover:scale-105"
          >
            Contact Us Today
          </Link>
        </div>
      </section>
    </main>
  )
}
