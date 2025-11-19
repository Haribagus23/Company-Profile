"use client"

import { useEffect, useState } from "react"
import { Canvas, useFrame } from "@react-three/fiber"
import { useRef } from "react"
import * as THREE from "three"

function EnergyBall() {
  const meshRef = useRef<THREE.Mesh>(null)
  const materialRef = useRef<THREE.ShaderMaterial | null>(null)
  const timeRef = useRef(0)

  useEffect(() => {
    if (meshRef.current) {
      const shaderMaterial = new THREE.ShaderMaterial({
        uniforms: {
          uTime: { value: 0 },
          uColor1: { value: new THREE.Color("#00FFFF") },
          uColor2: { value: new THREE.Color("#8A2BE2") },
        },
        vertexShader: `
          varying vec3 vPosition;
          varying vec3 vNormal;
          
          void main() {
            vPosition = position;
            vNormal = normalize(normalMatrix * normal);
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }
        `,
        fragmentShader: `
          uniform float uTime;
          uniform vec3 uColor1;
          uniform vec3 uColor2;
          varying vec3 vNormal;
          varying vec3 vPosition;
          
          void main() {
            vec3 viewDir = normalize(cameraPosition - vPosition);
            float fresnel = pow(1.0 - dot(vNormal, viewDir), 2.0);
            
            vec3 color = mix(uColor1, uColor2, sin(uTime) * 0.5 + 0.5);
            float glow = fresnel * (sin(uTime * 2.0) * 0.5 + 1.0);
            
            gl_FragColor = vec4(color * glow, 1.0);
          }
        `,
        wireframe: false,
      })

      meshRef.current.material = shaderMaterial
      materialRef.current = shaderMaterial
    }
  }, [])

  useFrame(() => {
    if (!meshRef.current || !materialRef.current) return

    timeRef.current += 0.01
    meshRef.current.rotation.x += 0.003
    meshRef.current.rotation.y += 0.005

    // Pulsating effect
    const scale = 1 + Math.sin(timeRef.current * 3) * 0.2
    meshRef.current.scale.set(scale, scale, scale)

    materialRef.current.uniforms.uTime.value = timeRef.current
  })

  return (
    <mesh ref={meshRef}>
      <icosahedronGeometry args={[1, 6]} />
      <meshBasicMaterial color="#00FFFF" />
    </mesh>
  )
}

function RotatingRings() {
  const group1Ref = useRef<THREE.Group>(null)
  const group2Ref = useRef<THREE.Group>(null)
  const group3Ref = useRef<THREE.Group>(null)

  useFrame(() => {
    if (group1Ref.current) group1Ref.current.rotation.x += 0.005
    if (group2Ref.current) group2Ref.current.rotation.y += -0.004
    if (group3Ref.current) group3Ref.current.rotation.z += 0.003
  })

  return (
    <>
      <group ref={group1Ref}>
        <mesh>
          <torusGeometry args={[1.5, 0.05, 16, 100]} />
          <meshBasicMaterial color="#00FFFF" emissive="#00FFFF" emissiveIntensity={0.8} />
        </mesh>
      </group>
      <group ref={group2Ref}>
        <mesh>
          <torusGeometry args={[2, 0.05, 16, 100]} />
          <meshBasicMaterial color="#8A2BE2" emissive="#8A2BE2" emissiveIntensity={0.6} />
        </mesh>
      </group>
      <group ref={group3Ref}>
        <mesh>
          <torusGeometry args={[2.5, 0.05, 16, 100]} />
          <meshBasicMaterial color="#00FFFF" emissive="#00FFFF" emissiveIntensity={0.4} />
        </mesh>
      </group>
    </>
  )
}

export default function LoadingScreen({ isLoading }: { isLoading: boolean }) {
  const [displayLoading, setDisplayLoading] = useState(isLoading)

  useEffect(() => {
    if (!isLoading) {
      const timer = setTimeout(() => setDisplayLoading(false), 500)
      return () => clearTimeout(timer)
    }
  }, [isLoading])

  if (!displayLoading) return null

  return (
    <div
      className={`fixed inset-0 z-50 bg-background flex items-center justify-center transition-opacity duration-500 ${isLoading ? "opacity-100" : "opacity-0 pointer-events-none"}`}
    >
      <div className="w-full h-full relative">
        <Canvas camera={{ position: [0, 0, 4], fov: 50 }} className="w-full h-full">
          <color attach="background" args={["#0a0a0a"]} />
          <EnergyBall />
          <RotatingRings />
          <pointLight position={[10, 10, 10]} intensity={1} color="#00FFFF" />
          <pointLight position={[-10, -10, -10]} intensity={0.5} color="#8A2BE2" />
        </Canvas>

        {/* Loading text with glow effect */}
        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
          <div className="text-2xl font-bold text-center">
            <span className="bg-gradient-to-r from-cyan-400 via-purple-500 to-cyan-400 bg-clip-text text-transparent animate-pulse">
              Initializing Nebula
            </span>
          </div>
          <div className="mt-8 flex gap-2">
            <div className="w-3 h-3 rounded-full bg-cyan-400 animate-bounce" style={{ animationDelay: "0s" }} />
            <div className="w-3 h-3 rounded-full bg-purple-500 animate-bounce" style={{ animationDelay: "0.2s" }} />
            <div className="w-3 h-3 rounded-full bg-cyan-400 animate-bounce" style={{ animationDelay: "0.4s" }} />
          </div>
        </div>
      </div>
    </div>
  )
}
