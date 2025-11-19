"use client"

import { motion } from "framer-motion"
import { useInView } from "react-intersection-observer"

const services = [
  {
    title: "Web Development",
    description: "Modern, responsive web applications built with cutting-edge technologies.",
    icon: "💻",
  },
  {
    title: "3D Design",
    description: "Interactive 3D experiences and immersive digital environments.",
    icon: "🎨",
  },
  {
    title: "UI/UX Design",
    description: "User-centered design solutions that are beautiful and functional.",
    icon: "✨",
  },
  {
    title: "Animation",
    description: "Smooth, engaging animations and motion design for web and interactive media.",
    icon: "🎬",
  },
]

export default function ServicesSection() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 })

  return (
    <section id="services" className="py-20 sm:py-32 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl sm:text-5xl font-bold mb-4 text-center">
            Our <span className="text-primary">Services</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-secondary rounded-full mx-auto mb-16"></div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group bg-background/50 border border-primary/30 p-8 rounded-lg neon-border hover:neon-glow-purple transition-all duration-300 hover:scale-105 cursor-pointer"
              >
                <div className="text-5xl mb-4">{service.icon}</div>
                <h3 className="text-xl font-semibold mb-3 text-primary group-hover:text-secondary transition-colors">
                  {service.title}
                </h3>
                <p className="text-foreground/70 leading-relaxed">{service.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
