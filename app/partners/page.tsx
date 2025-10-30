"use client"

import Link from "next/link"
import { Rocket, Users, Lightbulb } from "lucide-react"

export default function Partners() {
  const partners = [
    {
      name: "Amazon",
      description:
        "Expand your reach on the world's largest e-commerce platform with our expert optimization strategies.",
      icon: "🛍️",
    },
    {
      name: "Flipkart",
      description: "Dominate India's leading marketplace with data-driven insights and proven growth tactics.",
      icon: "📦",
    },
    {
      name: "Shopify",
      description: "Build and scale your independent store with seamless integration and expert guidance.",
      icon: "🏪",
    },
    {
      name: "Shiprocket",
      description: "Streamline your logistics and shipping operations across multiple channels effortlessly.",
      icon: "🚚",
    },
    {
      name: "Razorpay",
      description: "Secure payment processing and financial solutions for your growing business needs.",
      icon: "💳",
    },
    {
      name: "Disney+ Hotstar",
      description: "Reach millions of entertainment enthusiasts through strategic advertising partnerships.",
      icon: "🎬",
    },
    {
      name: "Meesho",
      description: "Tap into the social commerce revolution and reach resellers across India.",
      icon: "👥",
    },
    {
      name: "Jiomart",
      description: "Access India's fastest-growing digital marketplace with our specialized support.",
      icon: "🌐",
    },
    {
      name: "Amazon Ads Expert",
      description: "Maximize your advertising ROI with certified Amazon Ads expertise and optimization.",
      icon: "📊",
    },
    {
      name: "Amazon SPN",
      description: "Join the Seller Partner Network for exclusive benefits and priority support.",
      icon: "⭐",
    },
    {
      name: "Amazon Ads Verified",
      description: "Verified advertising partner status ensuring compliance and best practices.",
      icon: "✓",
    },
    {
      name: "Amazon Global Selling",
      description: "Expand internationally and sell to customers across multiple Amazon marketplaces.",
      icon: "🌍",
    },
  ]

  const benefits = [
    {
      title: "Accelerated Growth",
      description: "Expand your reach and tap into new markets with our extensive network and resources.",
      icon: Rocket,
    },
    {
      title: "Collaborative Support",
      description: "Work with a dedicated team committed to your success and mutual growth.",
      icon: Users,
    },
    {
      title: "Innovation Together",
      description: "Co-create solutions that drive industry innovation and set new standards.",
      icon: Lightbulb,
    },
  ]

  return (
    <main>
      {/* Hero Section */}
      <section className="section-padding bg-gradient-to-br from-primary/5 to-accent/5">
        <div className="container-max text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 text-foreground text-balance">
            Partner with Us
          </h1>
          <p className="text-xl text-primary font-semibold mb-6">Elevate Your Brand with Optiwise</p>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg leading-relaxed">
            At Optiwise, we believe in strategic partnerships to unlock new avenues of growth and innovation. Together,
            we can achieve extraordinary results.
          </p>
        </div>
      </section>

      {/* Partners Grid */}
      <section className="section-padding bg-background">
        <div className="container-max">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-foreground">Our Strategic Partners</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {partners.map((partner, i) => (
              <div
                key={i}
                className="bg-gradient-to-br from-card to-card/80 border border-border p-6 rounded-xl text-left hover:shadow-xl hover:border-primary/50 transition-all duration-300 group hover:scale-105 hover:-translate-y-1 animate-in fade-in slide-in-from-bottom-4"
                style={{
                  animationDelay: `${i * 50}ms`,
                  animationFillMode: "both",
                }}
              >
                <div className="flex items-start gap-4">
                  <div className="text-4xl flex-shrink-0">{partner.icon}</div>
                  <div className="flex-1">
                    <h3 className="font-bold text-lg text-foreground group-hover:text-primary transition-colors duration-200 mb-2">
                      {partner.name}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed group-hover:text-foreground/80 transition-colors duration-200">
                      {partner.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Partnership Benefits */}
      <section className="section-padding bg-secondary/30">
        <div className="container-max">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center text-foreground">
            Why Partner with Optiwise?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {benefits.map((benefit, i) => {
              const IconComponent = benefit.icon
              return (
                <div
                  key={i}
                  className="bg-card border border-border p-8 rounded-lg hover:shadow-lg hover:border-primary/30 transition-all duration-300 group animate-in fade-in slide-in-from-bottom-4"
                  style={{
                    animationDelay: `${i * 100}ms`,
                    animationFillMode: "both",
                  }}
                >
                  <div className="mb-4 inline-block p-3 bg-primary/10 rounded-lg group-hover:bg-primary/20 transition-colors duration-300">
                    <IconComponent size={28} className="text-primary" />
                  </div>
                  <h3 className="text-xl font-bold mb-3 text-foreground">{benefit.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{benefit.description}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-gradient-to-r from-primary to-blue-600 text-white">
        <div className="container-max text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">Interested in Partnering with Us?</h2>
          <p className="text-lg mb-8 opacity-90">Let's start working together and create something amazing</p>
          <Link
            href="/contact"
            className="inline-block px-8 py-3 bg-white text-primary rounded-lg font-bold hover:shadow-lg transition-all duration-300 hover:scale-105"
          >
            Get in Touch
          </Link>
        </div>
      </section>
    </main>
  )
}
