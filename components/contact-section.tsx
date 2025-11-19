"use client"

import type React from "react"

import { motion } from "framer-motion"
import { useInView } from "react-intersection-observer"
import { useState } from "react"

export default function ContactSection() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 })
  const [formData, setFormData] = useState({ name: "", email: "", message: "" })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => {
      setFormData({ name: "", email: "", message: "" })
      setSubmitted(false)
    }, 2000)
  }

  return (
    <section id="contact" className="py-20 sm:py-32 px-4 sm:px-6 lg:px-8 bg-card/30 relative overflow-hidden">
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-primary rounded-full mix-blend-screen filter blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-72 h-72 bg-secondary rounded-full mix-blend-screen filter blur-3xl"></div>
      </div>

      <div className="max-w-4xl mx-auto relative z-10">
        <motion.div
          ref={ref}
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl sm:text-5xl font-bold mb-4 text-center">
            Let's Create <span className="text-primary">Together</span>
          </h2>
          <p className="text-lg text-foreground/70 text-center mb-12">
            Have an idea? Let's bring it to life with our creative expertise and technical prowess.
          </p>

          <motion.form
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            onSubmit={handleSubmit}
            className="space-y-6"
          >
            <div className="grid md:grid-cols-2 gap-6">
              <input
                type="text"
                placeholder="Your Name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="bg-background/50 border border-primary/30 rounded-lg px-6 py-3 text-foreground placeholder-foreground/50 focus:outline-none focus:border-primary neon-border"
              />
              <input
                type="email"
                placeholder="Your Email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="bg-background/50 border border-primary/30 rounded-lg px-6 py-3 text-foreground placeholder-foreground/50 focus:outline-none focus:border-primary neon-border"
              />
            </div>

            <textarea
              placeholder="Your Message"
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              rows={6}
              className="w-full bg-background/50 border border-primary/30 rounded-lg px-6 py-3 text-foreground placeholder-foreground/50 focus:outline-none focus:border-primary neon-border"
            ></textarea>

            <motion.button
              type="submit"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-full bg-primary text-primary-foreground py-3 rounded-lg font-semibold neon-glow hover:neon-glow transition-all duration-300"
            >
              {submitted ? "✓ Message Sent!" : "Send Message"}
            </motion.button>
          </motion.form>

          <div className="mt-16 grid md:grid-cols-3 gap-8 text-center">
            <div>
              <p className="text-primary text-lg font-semibold mb-2">Email</p>
              <p className="text-foreground/70">hello@nebulastudio.com</p>
            </div>
            <div>
              <p className="text-primary text-lg font-semibold mb-2">Phone</p>
              <p className="text-foreground/70">+1 (555) 123-4567</p>
            </div>
            <div>
              <p className="text-primary text-lg font-semibold mb-2">Location</p>
              <p className="text-foreground/70">San Francisco, CA</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
