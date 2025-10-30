"use client"

import type React from "react"

import { useState } from "react"
import { Mail, Phone, MapPin } from "lucide-react"

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission
    console.log("Form submitted:", formData)
    alert("Thank you for your message! We will get back to you soon.")
    setFormData({ name: "", email: "", phone: "", message: "" })
  }

  return (
    <main>
      {/* Hero Section */}
      <section className="section-padding bg-gradient-to-r from-blue-50 to-cyan-50">
        <div className="container-max text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Keep in Touch with Us</h1>
          <p className="text-lg text-gray-700">Our Customer Care team are available Monday - Friday, 10AM - 5PM IST</p>
        </div>
      </section>

      {/* Contact Information */}
      <section className="section-padding bg-white">
        <div className="container-max grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {/* Address */}
          <div className="bg-gray-50 p-8 rounded-lg">
            <div className="flex items-center gap-3 mb-4">
              <MapPin className="text-primary" size={24} />
              <h3 className="text-xl font-bold">Our Address</h3>
            </div>
            <p className="text-gray-700 leading-relaxed">
              Techneer Ventures Pvt. Ltd.
              <br />
              Plot no: 367, Beside Tealogy Neo, PU 4<br />
              near Medanta Hospital, Scheme No 54
              <br />
              Indore, MP 452010
            </p>
          </div>

          {/* Phone */}
          <div className="bg-gray-50 p-8 rounded-lg">
            <div className="flex items-center gap-3 mb-4">
              <Phone className="text-primary" size={24} />
              <h3 className="text-xl font-bold">Phone Numbers</h3>
            </div>
            <p className="text-gray-700 space-y-2">
              <div>+91 88171-70132</div>
              <div>+91 73890-56787</div>
              <div>+91 62615-12321</div>
            </p>
          </div>

          {/* Email */}
          <div className="bg-gray-50 p-8 rounded-lg">
            <div className="flex items-center gap-3 mb-4">
              <Mail className="text-primary" size={24} />
              <h3 className="text-xl font-bold">Email</h3>
            </div>
            <p className="text-gray-700">
              <a href="mailto:hello@optiwise.co.in" className="hover:text-primary">
                hello@optiwise.co.in
              </a>
            </p>
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section className="section-padding bg-gray-50">
        <div className="container-max max-w-2xl">
          <h2 className="text-3xl font-bold mb-8 text-center">Get in Touch</h2>
          <form onSubmit={handleSubmit} className="bg-white p-8 rounded-lg shadow-md">
            <div className="mb-6">
              <label className="block text-sm font-semibold mb-2">Name</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                placeholder="Your Name"
              />
            </div>

            <div className="mb-6">
              <label className="block text-sm font-semibold mb-2">Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                placeholder="your@email.com"
              />
            </div>

            <div className="mb-6">
              <label className="block text-sm font-semibold mb-2">Phone</label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                placeholder="+91 XXXXX XXXXX"
              />
            </div>

            <div className="mb-6">
              <label className="block text-sm font-semibold mb-2">Message</label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows={5}
                className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                placeholder="Your message here..."
              />
            </div>

            <button
              type="submit"
              className="px-6 py-3 bg-primary text-white rounded-full font-semibold hover:scale-105 transition-transform w-full"
            >
              Send Message
            </button>
          </form>
        </div>
      </section>

      {/* Map Section */}
      <section className="section-padding bg-white">
        <div className="container-max">
          <h2 className="text-3xl font-bold mb-8 text-center">Find Us on Map</h2>
          <div className="rounded-lg overflow-hidden shadow-lg h-96">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3679.5234567890123!2d75.8572!3d22.7196!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3962e2f8d8d8d8d9%3A0x1234567890abcdef!2sTechneer%20Ventures%20Pvt.%20Ltd.!5e0!3m2!1sen!2sin!4v1234567890"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Optiwise Office Location"
            />
          </div>
        </div>
      </section>
    </main>
  )
}
