"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { ChevronLeft, ChevronRight, Star, Zap, TrendingUp, Code, Camera, Palette, Shield } from "lucide-react"

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0)

  const slides = [
    {
      title: "Build a successful ecommerce business.",
      subtitle: "AI-powered platform to catalog products, manage inventory, and boost sales performance.",
      cta: "CONNECT WITH US",
    },
    {
      title: "Supercharge Your eCommerce Growth with Optiwise",
      subtitle: "Streamline operations, automate workflows, and scale your business effortlessly.",
      cta: "GET STARTED",
    },
    {
      title: "Unlock Your Digital Potential",
      subtitle: "Experience excellence with our comprehensive eCommerce solutions.",
      cta: "EXPLORE NOW",
    },
  ]

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [])

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % slides.length)
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)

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
      {/* Hero Slider */}
      <section className="relative h-96 md:h-[500px] bg-gradient-to-br from-primary/5 to-accent/5 overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center z-10 px-8 max-w-3xl">
            <p className="text-accent font-semibold mb-4 uppercase tracking-wider text-sm">
              TO OPTIWISE BUSINESS WISELY
            </p>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-4 leading-tight text-balance">
              {slides[currentSlide].title}
            </h1>
            <p className="text-muted-foreground mb-8 max-w-2xl mx-auto text-lg">{slides[currentSlide].subtitle}</p>
            <Link
              href="/contact"
              className="inline-block px-8 py-3 bg-primary text-white rounded-lg font-semibold hover:opacity-90 transition-all duration-300 hover:shadow-lg"
            >
              {slides[currentSlide].cta} →
            </Link>
          </div>
        </div>

        {/* Slider Controls */}
        <button
          onClick={prevSlide}
          className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 z-20 bg-white/90 hover:bg-white p-2.5 rounded-lg transition-all duration-300 hover:shadow-lg"
          aria-label="Previous slide"
        >
          <ChevronLeft size={24} className="text-foreground" />
        </button>
        <button
          onClick={nextSlide}
          className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 z-20 bg-white/90 hover:bg-white p-2.5 rounded-lg transition-all duration-300 hover:shadow-lg"
          aria-label="Next slide"
        >
          <ChevronRight size={24} className="text-foreground" />
        </button>

        {/* Slide Indicators */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex gap-2">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentSlide(i)}
              className={`transition-all duration-300 h-2 rounded-full ${
                i === currentSlide ? "bg-primary w-8" : "bg-primary/30 w-2 hover:bg-primary/50"
              }`}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>
      </section>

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
