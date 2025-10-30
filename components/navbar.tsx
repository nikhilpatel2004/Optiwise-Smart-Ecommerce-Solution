"use client"

import { useState } from "react"
import Link from "next/link"
import { Menu, X, MessageCircle } from "lucide-react"

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="sticky top-0 z-50 bg-background border-b border-border shadow-sm transition-all duration-300">
      <div className="container-max flex items-center justify-between py-4">
        {/* Logo */}
        <Link
          href="/"
          className="text-2xl md:text-3xl font-bold text-primary hover:opacity-80 transition-colors duration-200 flex-shrink-0"
        >
          Optiwise
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-1">
          <Link
            href="/"
            className="px-4 py-2 text-foreground font-medium hover:text-primary transition-colors duration-200 relative group"
          >
            Home
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary group-hover:w-full transition-all duration-300"></span>
          </Link>
          <Link
            href="/about"
            className="px-4 py-2 text-foreground font-medium hover:text-primary transition-colors duration-200 relative group"
          >
            About Us
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary group-hover:w-full transition-all duration-300"></span>
          </Link>
          <Link
            href="/services"
            className="px-4 py-2 text-foreground font-medium hover:text-primary transition-colors duration-200 relative group"
          >
            Services
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary group-hover:w-full transition-all duration-300"></span>
          </Link>
          <Link
            href="/partners"
            className="px-4 py-2 text-foreground font-medium hover:text-primary transition-colors duration-200 relative group"
          >
            Partners
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary group-hover:w-full transition-all duration-300"></span>
          </Link>
          <Link
            href="/contact"
            className="px-4 py-2 text-foreground font-medium hover:text-primary transition-colors duration-200 relative group"
          >
            Contact
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary group-hover:w-full transition-all duration-300"></span>
          </Link>
        </div>

        {/* Right Actions */}
        <div className="hidden md:flex items-center gap-3">
          <a
            href="https://wa.me/918817170132"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-primary border-2 border-primary px-4 py-2 rounded-lg hover:bg-primary hover:text-white transition-all duration-300 font-medium text-sm"
          >
            <MessageCircle size={18} />
            WhatsApp
          </a>
          <Link
            href="/contact"
            className="px-6 py-2.5 bg-primary text-white rounded-lg font-semibold hover:opacity-90 transition-all duration-300 hover:shadow-lg text-sm"
          >
            Get Started
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden p-2 hover:bg-secondary rounded-lg transition-colors duration-200"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
        >
          {isOpen ? <X size={24} className="text-foreground" /> : <Menu size={24} className="text-foreground" />}
        </button>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="md:hidden bg-background border-t border-border py-4 px-4 flex flex-col gap-2 animate-in fade-in slide-in-from-top-2 duration-300">
          <Link
            href="/"
            className="text-foreground font-medium hover:text-primary py-2.5 px-3 rounded-lg hover:bg-secondary transition-colors duration-200"
          >
            Home
          </Link>
          <Link
            href="/about"
            className="text-foreground font-medium hover:text-primary py-2.5 px-3 rounded-lg hover:bg-secondary transition-colors duration-200"
          >
            About Us
          </Link>
          <Link
            href="/services"
            className="text-foreground font-medium hover:text-primary py-2.5 px-3 rounded-lg hover:bg-secondary transition-colors duration-200"
          >
            Services
          </Link>
          <Link
            href="/partners"
            className="text-foreground font-medium hover:text-primary py-2.5 px-3 rounded-lg hover:bg-secondary transition-colors duration-200"
          >
            Partners
          </Link>
          <Link
            href="/contact"
            className="text-foreground font-medium hover:text-primary py-2.5 px-3 rounded-lg hover:bg-secondary transition-colors duration-200"
          >
            Contact
          </Link>
          <div className="flex flex-col gap-2 mt-2 pt-2 border-t border-border">
            <a
              href="https://wa.me/918817170132"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 text-primary border-2 border-primary px-4 py-2.5 rounded-lg hover:bg-primary hover:text-white transition-all duration-300 font-medium"
            >
              <MessageCircle size={18} />
              WhatsApp
            </a>
            <Link
              href="/contact"
              className="inline-block px-6 py-2.5 bg-primary text-white rounded-lg font-semibold hover:opacity-90 transition-all duration-300 text-center"
            >
              Get Started
            </Link>
          </div>
        </div>
      )}
    </nav>
  )
}
