"use client"

import { motion } from "framer-motion"
import { useInView } from "react-intersection-observer"
import { useState } from "react"

const portfolioItems = [
  {
    id: 1,
    title: "Interactive Galaxy Explorer",
    category: "3D Experience",
    image: "/3d-galaxy-interactive-experience.jpg",
  },
  {
    id: 2,
    title: "E-Commerce Platform",
    category: "Web Development",
    image: "/modern-ecommerce-website.png",
  },
  {
    id: 3,
    title: "Immersive Brand Experience",
    category: "Animation",
    image: "/animated-brand-experience.jpg",
  },
  {
    id: 4,
    title: "Data Visualization Dashboard",
    category: "UI/UX Design",
    image: "/data-visualization-dashboard.png",
  },
]

export default function PortfolioSection() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 })
  const [hoveredId, setHoveredId] = useState<number | null>(null)

  return (
    <section id="work" className="py-20 sm:py-32 px-4 sm:px-6 lg:px-8 bg-card/30">
      <div className="max-w-7xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl sm:text-5xl font-bold mb-4 text-center">
            Our <span className="text-primary">Portfolio</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-secondary rounded-full mx-auto mb-16"></div>

          <div className="grid md:grid-cols-2 gap-8">
            {portfolioItems.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={inView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className="relative overflow-hidden rounded-lg"
                onMouseEnter={() => setHoveredId(item.id)}
                onMouseLeave={() => setHoveredId(null)}
              >
                <div className="relative h-96 bg-background/50 border border-primary/30 rounded-lg overflow-hidden group">
                  <img
                    src={item.image || "/placeholder.svg"}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                    <div>
                      <p className="text-sm text-primary mb-1">{item.category}</p>
                      <h3 className="text-2xl font-bold text-foreground">{item.title}</h3>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
