"use client"

import { motion } from "framer-motion"
import { useInView } from "react-intersection-observer"

const teamMembers = [
  {
    id: 1,
    name: "Alex Chen",
    role: "Creative Director",
    image: "/creative-director-portrait.png",
  },
  {
    id: 2,
    name: "Sarah Johnson",
    role: "Lead Developer",
    image: "/professional-portrait-developer.png",
  },
  {
    id: 3,
    name: "Marcus Wilson",
    role: "3D Artist",
    image: "/professional-portrait-3d-artist.jpg",
  },
  {
    id: 4,
    name: "Emily Rodriguez",
    role: "UI/UX Designer",
    image: "/professional-portrait-designer.jpg",
  },
]

export default function TeamSection() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 })

  return (
    <section id="team" className="py-20 sm:py-32 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl sm:text-5xl font-bold mb-4 text-center">
            Meet Our <span className="text-primary">Team</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-secondary rounded-full mx-auto mb-16"></div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member, index) => (
              <motion.div
                key={member.id}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group text-center"
              >
                <div className="relative mb-4 overflow-hidden rounded-lg">
                  <img
                    src={member.image || "/placeholder.svg"}
                    alt={member.name}
                    className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 neon-glow"></div>
                </div>
                <h3 className="text-lg font-semibold text-foreground">{member.name}</h3>
                <p className="text-primary text-sm mt-1">{member.role}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
