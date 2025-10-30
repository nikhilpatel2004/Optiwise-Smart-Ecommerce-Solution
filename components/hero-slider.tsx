"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { ChevronLeft, ChevronRight } from "lucide-react"

const slides = [
  {
    title: "Build a successful ecommerce business.",
    subtitle:
      "AI-powered platform to catalog products, manage inventory, and boost sales performance.",
    cta: "CONNECT WITH US",
  },
  {
    title: "Supercharge Your eCommerce Growth with Optiwise",
    subtitle:
      "Streamline operations, automate workflows, and scale your business effortlessly.",
    cta: "GET STARTED",
  },
  {
    title: "Unlock Your Digital Potential",
    subtitle:
      "Experience excellence with our comprehensive eCommerce solutions.",
    cta: "EXPLORE NOW",
  },
]

export function HeroSlider() {
  const [currentSlide, setCurrentSlide] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [])

  const nextSlide = () =>
    setCurrentSlide((prev) => (prev + 1) % slides.length)
  const prevSlide = () =>
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)

  return (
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
          <Link href="/contact" className="inline-block px-8 py-3 bg-primary text-white rounded-lg font-semibold hover:opacity-90 transition-all duration-300 hover:shadow-lg">
            {slides[currentSlide].cta} →
          </Link>
        </div>
      </div>

      <button onClick={prevSlide} className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 z-20 bg-white/90 hover:bg-white p-2.5 rounded-lg transition-all duration-300 hover:shadow-lg" aria-label="Previous slide">
        <ChevronLeft size={24} className="text-foreground" />
      </button>
      <button onClick={nextSlide} className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 z-20 bg-white/90 hover:bg-white p-2.5 rounded-lg transition-all duration-300 hover:shadow-lg" aria-label="Next slide">
        <ChevronRight size={24} className="text-foreground" />
      </button>

      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex gap-2">
        {slides.map((_, i) => (
          <button key={i} onClick={() => setCurrentSlide(i)} className={`transition-all duration-300 h-2 rounded-full ${i === currentSlide ? "bg-primary w-8" : "bg-primary/30 w-2 hover:bg-primary/50"}`} aria-label={`Go to slide ${i + 1}`} />
        ))}
      </div>
    </section>
  )
}