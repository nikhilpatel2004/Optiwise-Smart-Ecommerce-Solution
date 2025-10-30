import Link from "next/link"
import { Facebook, Instagram, Linkedin, Mail, Phone, MapPin } from "lucide-react"

export default function Footer() {
  return (
    <footer className="bg-background border-t border-border">
      {/* Main Footer Content */}
      <div className="container-max py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12 mb-12">
          {/* Brand Section */}
          <div className="flex flex-col">
            <h3 className="text-2xl font-bold text-primary mb-4">Optiwise</h3>
            <p className="text-muted-foreground text-sm leading-relaxed mb-6">
              AI-powered eCommerce solutions to streamline your business operations and boost sales performance.
            </p>
            <div className="flex gap-3">
              <a
                href="#"
                className="bg-secondary hover:bg-primary text-foreground hover:text-white p-2.5 rounded-lg transition-all duration-300 hover:scale-110"
                aria-label="Facebook"
              >
                <Facebook size={18} />
              </a>
              <a
                href="#"
                className="bg-secondary hover:bg-primary text-foreground hover:text-white p-2.5 rounded-lg transition-all duration-300 hover:scale-110"
                aria-label="Instagram"
              >
                <Instagram size={18} />
              </a>
              <a
                href="#"
                className="bg-secondary hover:bg-primary text-foreground hover:text-white p-2.5 rounded-lg transition-all duration-300 hover:scale-110"
                aria-label="LinkedIn"
              >
                <Linkedin size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold mb-6 text-foreground">Quick Links</h4>
            <ul className="space-y-3">
              <li>
                <Link
                  href="/"
                  className="text-muted-foreground hover:text-primary transition-colors duration-200 text-sm font-medium"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="text-muted-foreground hover:text-primary transition-colors duration-200 text-sm font-medium"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/services"
                  className="text-muted-foreground hover:text-primary transition-colors duration-200 text-sm font-medium"
                >
                  Services
                </Link>
              </li>
              <li>
                <Link
                  href="/partners"
                  className="text-muted-foreground hover:text-primary transition-colors duration-200 text-sm font-medium"
                >
                  Partners
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-muted-foreground hover:text-primary transition-colors duration-200 text-sm font-medium"
                >
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-bold mb-6 text-foreground">Contact Info</h4>
            <ul className="space-y-4">
              <li className="flex gap-3 items-start">
                <Phone size={18} className="text-primary mt-0.5 flex-shrink-0" />
                <div className="text-sm">
                  <p className="text-muted-foreground">+91 88171-70132</p>
                  <p className="text-muted-foreground">+91 73890-56787</p>
                </div>
              </li>
              <li className="flex gap-3 items-start">
                <Mail size={18} className="text-primary mt-0.5 flex-shrink-0" />
                <p className="text-muted-foreground text-sm">hello@optiwise.co.in</p>
              </li>
            </ul>
          </div>

          {/* Address */}
          <div>
            <h4 className="text-lg font-bold mb-6 text-foreground">Our Address</h4>
            <div className="flex gap-3 items-start">
              <MapPin size={18} className="text-primary mt-0.5 flex-shrink-0" />
              <p className="text-muted-foreground text-sm leading-relaxed">
                Techneer Ventures Pvt. Ltd.
                <br />
                Plot no: 367, Beside Tealogy Neo, PU 4
                <br />
                near Medanta Hospital, Scheme No 54
                <br />
                Indore, MP 452010
              </p>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-border pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-muted-foreground text-sm">© 2025 Techneer Ventures Pvt. Ltd. All rights reserved.</p>
            <div className="flex gap-6">
              <a href="#" className="text-muted-foreground hover:text-primary text-sm transition-colors duration-200">
                Privacy Policy
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary text-sm transition-colors duration-200">
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
