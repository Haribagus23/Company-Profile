"use client"

import { useEffect, useRef } from "react"
import { Canvas } from "@react-three/fiber"
import { PerspectiveCamera, OrbitControls, Sphere, MeshDistortMaterial } from "@react-three/drei"
import { motion } from "framer-motion"

function RotatingNebula() {
  const meshRef = useRef(null)

  useEffect(() => {
    if (meshRef.current) {
      const animate = () => {
        if (meshRef.current) {
          meshRef.current.rotation.x += 0.002
          meshRef.current.rotation.y += 0.003
        }
      }
      const interval = setInterval(animate, 16)
      return () => clearInterval(interval)
    }
  }, [])

  return (
    <group ref={meshRef}>
      <Sphere args={[2, 64, 64]} scale={1}>
        <MeshDistortMaterial
          color="#00FFFF"
          attach="material"
          distort={0.5}
          speed={2}
          wireframe={true}
          transparent={true}
          opacity={0.6}
        />
      </Sphere>
      <Sphere args={[2.5, 64, 64]} scale={1}>
        <MeshDistortMaterial
          color="#8A2BE2"
          attach="material"
          distort={0.3}
          speed={1.5}
          wireframe={true}
          transparent={true}
          opacity={0.3}
        />
      </Sphere>
    </group>
  )
}

export default function HeroSection({ mousePosition }: { mousePosition: { x: number; y: number } }) {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      <div className="absolute inset-0 z-0">
        <Canvas>
          <PerspectiveCamera makeDefault position={[0, 0, 5]} />
          <OrbitControls
            enableRotate={true}
            enableZoom={false}
            enablePan={false}
            autoRotate={true}
            autoRotateSpeed={0.5}
          />
          <ambientLight intensity={0.5} />
          <pointLight position={[10, 10, 10]} intensity={1} color="#00FFFF" />
          <pointLight position={[-10, -10, 10]} intensity={0.8} color="#8A2BE2" />
          <RotatingNebula />
        </Canvas>
      </div>

      <div className="relative z-10 text-center px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <h1 className="text-5xl sm:text-7xl font-bold mb-4">
            <span className="gradient-neon bg-clip-text text-transparent">Nebula Studio</span>
          </h1>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <p className="text-lg sm:text-2xl text-foreground/70 mb-8">Blending Art, Code, and Imagination</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <button className="px-8 py-3 bg-primary text-primary-foreground rounded-lg font-semibold neon-glow hover:scale-105 transition-transform">
            Explore Our Work
          </button>
          <button className="px-8 py-3 border border-primary text-primary rounded-lg font-semibold hover:bg-primary/10 transition-colors">
            Get in Touch
          </button>
        </motion.div>
      </div>

      <motion.div
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
      >
        <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </motion.div>
    </section>
  )
}
