"use client"

import { motion } from "framer-motion"
import { useInView } from "react-intersection-observer"

export default function AboutSection() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 })

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, x: -50 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.8 } },
  }

  return (
    <section id="about" className="py-20 sm:py-32 px-4 sm:px-6 lg:px-8 bg-card/30">
      <div className="max-w-7xl mx-auto">
        <motion.div ref={ref} variants={containerVariants} initial="hidden" animate={inView ? "visible" : "hidden"}>
          <motion.div variants={itemVariants} className="mb-12">
            <h2 className="text-4xl sm:text-5xl font-bold mb-4">
              About <span className="text-primary">Nebula Studio</span>
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-primary to-secondary rounded-full"></div>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
            <motion.div variants={itemVariants}>
              <p className="text-lg text-foreground/70 leading-relaxed mb-6">
                We're a creative tech agency specializing in pushing the boundaries of digital experiences. Our team
                combines cutting-edge web technologies with artistic vision to create immersive, interactive digital
                products.
              </p>
              <p className="text-lg text-foreground/70 leading-relaxed">
                From concept to execution, we craft experiences that resonate with audiences and drive meaningful
                engagement through innovative 3D design, interactive animations, and modern web development.
              </p>
            </motion.div>

            <motion.div variants={itemVariants} className="grid grid-cols-2 gap-6">
              <div className="bg-background/50 border border-primary/30 p-6 rounded-lg neon-border">
                <div className="text-3xl font-bold text-primary mb-2">50+</div>
                <p className="text-foreground/70">Projects Completed</p>
              </div>
              <div className="bg-background/50 border border-primary/30 p-6 rounded-lg neon-border">
                <div className="text-3xl font-bold text-primary mb-2">30+</div>
                <p className="text-foreground/70">Team Members</p>
              </div>
              <div className="bg-background/50 border border-primary/30 p-6 rounded-lg neon-border">
                <div className="text-3xl font-bold text-primary mb-2">100%</div>
                <p className="text-foreground/70">Client Satisfaction</p>
              </div>
              <div className="bg-background/50 border border-primary/30 p-6 rounded-lg neon-border">
                <div className="text-3xl font-bold text-primary mb-2">15+</div>
                <p className="text-foreground/70">Years Experience</p>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
