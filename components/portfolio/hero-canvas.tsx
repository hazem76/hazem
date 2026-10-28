'use client'

import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { useMemo, useRef } from 'react'
import * as THREE from 'three'

const CYAN = '#00f2fe'
const INDIGO = '#4facfe'

function buildNetwork(count: number, radius: number, threshold: number) {
  const points: THREE.Vector3[] = []
  const golden = Math.PI * (3 - Math.sqrt(5))
  for (let i = 0; i < count; i++) {
    const y = 1 - (i / (count - 1)) * 2
    const r = Math.sqrt(1 - y * y)
    const theta = golden * i
    const jitter = radius * (0.85 + Math.sin(i * 12.9898) * 0.15)
    points.push(new THREE.Vector3(Math.cos(theta) * r * jitter, y * jitter, Math.sin(theta) * r * jitter))
  }

  const nodePositions = new Float32Array(points.flatMap((p) => [p.x, p.y, p.z]))
  const linePositions: number[] = []
  for (let i = 0; i < points.length; i++) {
    for (let j = i + 1; j < points.length; j++) {
      if (points[i].distanceTo(points[j]) < threshold) {
        linePositions.push(points[i].x, points[i].y, points[i].z, points[j].x, points[j].y, points[j].z)
      }
    }
  }
  return { nodePositions, linePositions: new Float32Array(linePositions) }
}

function buildParticles(count: number) {
  const positions = new Float32Array(count * 3)
  for (let i = 0; i < count; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 22
    positions[i * 3 + 1] = (Math.random() - 0.5) * 14
    positions[i * 3 + 2] = (Math.random() - 0.5) * 10 - 2
  }
  return positions
}

function NeuralCore() {
  const tilt = useRef<THREE.Group>(null)
  const spin = useRef<THREE.Group>(null)
  const shell = useRef<THREE.Mesh>(null)
  const viewport = useThree((s) => s.viewport)

  const { nodePositions, linePositions } = useMemo(() => buildNetwork(72, 1.75, 0.82), [])

  const offsetX = viewport.width > 7 ? viewport.width * 0.22 : 0
  const scale = viewport.width > 7 ? 1 : 0.8

  useFrame((state, delta) => {
    if (spin.current) {
      spin.current.rotation.y += delta * 0.12
      spin.current.rotation.x += delta * 0.04
    }
    if (shell.current) {
      shell.current.rotation.y -= delta * 0.06
      shell.current.rotation.z += delta * 0.03
    }
    if (tilt.current) {
      const { x, y } = state.pointer
      tilt.current.rotation.x = THREE.MathUtils.damp(tilt.current.rotation.x, -y * 0.5, 3, delta)
      tilt.current.rotation.y = THREE.MathUtils.damp(tilt.current.rotation.y, x * 0.7, 3, delta)
      tilt.current.position.y = Math.sin(state.clock.elapsedTime * 0.8) * 0.12
    }
  })

  return (
    <group position={[offsetX, 0, 0]} scale={scale}>
      <group ref={tilt}>
        <group ref={spin}>
          <mesh>
            <icosahedronGeometry args={[1.05, 1]} />
            <meshBasicMaterial color={CYAN} wireframe transparent opacity={0.45} />
          </mesh>
          <points>
            <bufferGeometry>
              <bufferAttribute attach="attributes-position" args={[nodePositions, 3]} />
            </bufferGeometry>
            <pointsMaterial
              color={CYAN}
              size={0.07}
              sizeAttenuation
              transparent
              opacity={0.95}
              blending={THREE.AdditiveBlending}
              depthWrite={false}
            />
          </points>
          <lineSegments>
            <bufferGeometry>
              <bufferAttribute attach="attributes-position" args={[linePositions, 3]} />
            </bufferGeometry>
            <lineBasicMaterial
              color={INDIGO}
              transparent
              opacity={0.28}
              blending={THREE.AdditiveBlending}
              depthWrite={false}
            />
          </lineSegments>
        </group>
        <mesh ref={shell}>
          <icosahedronGeometry args={[2.5, 0]} />
          <meshBasicMaterial color={INDIGO} wireframe transparent opacity={0.12} />
        </mesh>
      </group>
    </group>
  )
}

function ParticleField() {
  const ref = useRef<THREE.Points>(null)
  const positions = useMemo(() => buildParticles(700), [])

  useFrame((state, delta) => {
    if (!ref.current) return
    ref.current.rotation.y += delta * 0.01
    ref.current.position.x = THREE.MathUtils.damp(ref.current.position.x, state.pointer.x * 0.3, 2, delta)
    ref.current.position.y = THREE.MathUtils.damp(ref.current.position.y, state.pointer.y * 0.2, 2, delta)
  })

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        color="#ffffff"
        size={0.022}
        sizeAttenuation
        transparent
        opacity={0.45}
        depthWrite={false}
      />
    </points>
  )
}

export default function HeroCanvas() {
  return (
    <Canvas
      camera={{ position: [0, 0, 6], fov: 50 }}
      dpr={[1, 1.5]}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      eventSource={typeof document !== 'undefined' ? document.body : undefined}
      eventPrefix="client"
      aria-hidden="true"
    >
      <ParticleField />
      <NeuralCore />
    </Canvas>
  )
}
