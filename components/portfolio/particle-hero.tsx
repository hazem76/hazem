'use client'

import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'

const DOT_COUNT = 78000

type Uniforms = {
  uTime: { value: number }
  uReveal: { value: number }
  uPointer: { value: THREE.Vector2 }
  uAssemble: { value: number }
  uSweep: { value: number }
  uSweepActive: { value: number }
}

export function ParticleHero() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const fallbackCanvasRef = useRef<HTMLCanvasElement>(null)
  const stageRef = useRef<HTMLElement>(null)
  const [progress, setProgress] = useState(0)
  const [ready, setReady] = useState(false)
  const [revealed, setRevealed] = useState(false)
  const revealRef = useRef(false)
  const freezeRef = useRef(false)
  const revealTimer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const pointUniforms = useRef<Uniforms | null>(null)
  const target = useRef(new THREE.Vector2())

  useEffect(() => {
    const canvas = canvasRef.current
    const fallbackCanvas = fallbackCanvasRef.current
    const stage = stageRef.current
    if (!canvas || !fallbackCanvas || !stage) return

    let renderer: THREE.WebGLRenderer | null = null
    let fallbackContext: CanvasRenderingContext2D | null = null
    try {
      const context = canvas.getContext('webgl2', { alpha: true, antialias: true, powerPreference: 'high-performance' })
      if (!context) throw new Error('WebGL2 is unavailable')
      renderer = new THREE.WebGLRenderer({ canvas, context, alpha: true, antialias: true, powerPreference: 'high-performance' })
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75))
      renderer.setClearColor(0x000000, 0)
    } catch {
      fallbackContext = fallbackCanvas.getContext('2d')
      canvas.style.display = 'none'
      fallbackCanvas.style.display = 'block'
    }
    const dpr = Math.min(window.devicePixelRatio, 1.75)
    let fallbackPositions: Float32Array | null = null
    let fallbackRandoms: Float32Array | null = null
    let fallbackLights: Float32Array | null = null
    let lastFallbackDraw = 0

    const scene = new THREE.Scene()
    const camera = new THREE.OrthographicCamera(-3.15, 3.15, 3.15, -3.15, 0.1, 30)
    camera.position.set(0, 0, 9)
    const bust = new THREE.Group()
    scene.add(bust)

    const uniforms: Uniforms = {
      uTime: { value: 0 },
      uReveal: { value: 0 },
      uPointer: { value: new THREE.Vector2() },
      uAssemble: { value: 0 },
      uSweep: { value: 2.2 },
      uSweepActive: { value: 0 },
    }
    pointUniforms.current = uniforms

    const material = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: true,
      blending: THREE.AdditiveBlending,
      uniforms,
      vertexShader: `
        attribute float aRandom;
        attribute float aLight;
        attribute vec3 aNormal;
        varying float vLight;
        varying float vReveal;
        uniform float uTime;
        uniform float uReveal;
        uniform vec2 uPointer;
        uniform float uAssemble;
        uniform float uSweep;
        uniform float uSweepActive;
        void main() {
          vec3 p = position;
          float flight = smoothstep(0.0, 1.0, uAssemble - aRandom * 0.18);
          vec3 ring = vec3(cos(aRandom * 6.28318) * 0.16, sin(aRandom * 6.28318) * 0.16, 0.0);
          p = mix(ring, p, flight);
          float idle = sin(uTime * 0.7 + aRandom * 10.0) * 0.008 * (1.0 - uReveal);
          p.x += idle * (0.35 + aRandom);
          float turn = (uPointer.x * 0.38) * smoothstep(-1.8, 1.0, p.y);
          p.x += p.z * turn;
          p.z -= abs(p.x) * turn * 0.2;
          float band = 1.0 - smoothstep(0.0, 0.15, abs(p.y - uSweep));
          float sweep = 1.0 + 0.48 * band * uSweepActive;
          p.xy *= 1.0 - uReveal * smoothstep(0.0, 0.98, (p.y + 2.0) / 4.1) * 0.94;
          p.z *= 1.0 - uReveal;
          vec4 mv = modelViewMatrix * vec4(p, 1.0);
          gl_Position = projectionMatrix * mv;
          gl_PointSize = (0.9 + aRandom * 1.05) * (1.0 + aLight * 0.16) * sweep * (1.0 - uReveal * 0.99);
          vec3 normal = normalize(aNormal);
          vec3 keyDirection = normalize(vec3(uPointer.x * 0.85, uPointer.y * 0.7, 1.0));
          float keyLight = max(dot(normal, keyDirection), 0.0);
          float rimLight = pow(1.0 - max(dot(normal, vec3(0.0, 0.0, 1.0)), 0.0), 2.0);
          vLight = aLight + keyLight * 0.18 + rimLight * 0.12;
          vReveal = uReveal;
        }
      `,
      fragmentShader: `
        varying float vLight;
        varying float vReveal;
        void main() {
          vec2 p = gl_PointCoord - vec2(0.5);
          float d = length(p);
          if (d > 0.5) discard;
          float core = smoothstep(0.5, 0.08, d);
          vec3 red = vec3(0.64, 0.035, 0.055) * (0.72 + vLight * 0.42);
          gl_FragColor = vec4(red, core * (1.0 - vReveal));
        }
      `,
    })

    let points: THREE.Points | null = null
    let animationFrame = 0
    let assemblyStartedAt: number | null = null
    let sweepStartedAt: number | null = null
    let alive = true
    const onResize = () => {
      if (!stage) return
      const width = stage.clientWidth
      const height = stage.clientHeight
      renderer?.setSize(width, height)
      fallbackCanvas.width = Math.round(width * dpr)
      fallbackCanvas.height = Math.round(height * dpr)
      fallbackContext?.setTransform(dpr, 0, 0, dpr, 0, 0)
      const aspect = width / height
      const viewHeight = 6.3
      camera.left = (-viewHeight * aspect) / 2
      camera.right = (viewHeight * aspect) / 2
      camera.top = viewHeight / 2
      camera.bottom = -viewHeight / 2
      camera.updateProjectionMatrix()
      bust.scale.setScalar(Math.min(1.12, Math.max(0.78, height / 760)))
      bust.position.x = width > 900 ? 0.03 : 0
    }
    onResize()
    const resize = new ResizeObserver(onResize)
    resize.observe(stage)

    const onPointer = (event: PointerEvent) => {
      const rect = stage.getBoundingClientRect()
      target.current.set(((event.clientX - rect.left) / rect.width) * 2 - 1, 1 - ((event.clientY - rect.top) / rect.height) * 2)
    }
    const onLeave = () => target.current.set(0, 0)
    stage.addEventListener('pointermove', onPointer)
    stage.addEventListener('pointerleave', onLeave)

    const loadDots = async () => {
      const response = await fetch('/bust-points.bin')
      if (!response.ok) throw new Error('Dot asset unavailable')
      const total = Number(response.headers.get('content-length')) || 2496000
      const reader = response.body?.getReader()
      const chunks: Uint8Array[] = []
      let loaded = 0
      if (reader) {
        while (true) {
          const { done, value } = await reader.read()
          if (done) break
          chunks.push(value)
          loaded += value.length
          setProgress(Math.min(99, Math.round((loaded / total) * 100)))
        }
      } else {
        const buffer = new Uint8Array(await response.arrayBuffer())
        chunks.push(buffer)
        loaded = buffer.length
      }
      const bytes = new Uint8Array(loaded)
      let offset = 0
      for (const chunk of chunks) { bytes.set(chunk, offset); offset += chunk.length }
      const values = new Float32Array(bytes.buffer)
      const positions = new Float32Array(DOT_COUNT * 3)
      const normals = new Float32Array(DOT_COUNT * 3)
      const randoms = new Float32Array(DOT_COUNT)
      const lights = new Float32Array(DOT_COUNT)
      for (let i = 0; i < DOT_COUNT; i++) {
        positions.set(values.subarray(i * 8, i * 8 + 3), i * 3)
        normals.set(values.subarray(i * 8 + 3, i * 8 + 6), i * 3)
        randoms[i] = values[i * 8 + 6]
        lights[i] = values[i * 8 + 7]
      }
      if (renderer) {
        const geometry = new THREE.BufferGeometry()
        geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
        geometry.setAttribute('aNormal', new THREE.BufferAttribute(normals, 3))
        geometry.setAttribute('aRandom', new THREE.BufferAttribute(randoms, 1))
        geometry.setAttribute('aLight', new THREE.BufferAttribute(lights, 1))
        points = new THREE.Points(geometry, material)
        bust.add(points)
      } else {
        fallbackPositions = positions
        fallbackRandoms = randoms
        fallbackLights = lights
      }
      setProgress(100)
      setReady(true)
      assemblyStartedAt = performance.now()
    }
    void loadDots().catch(() => setProgress(0))

    const animationStartedAt = performance.now()
    const render = () => {
      if (!alive) return
      animationFrame = requestAnimationFrame(render)
      uniforms.uTime.value = (performance.now() - animationStartedAt) / 1000
      if (assemblyStartedAt !== null) {
        const elapsed = (performance.now() - assemblyStartedAt) / 1000
        uniforms.uAssemble.value = Math.min(1, elapsed / 1.45)
        if (elapsed >= 1.45 && sweepStartedAt === null) sweepStartedAt = performance.now()
        if (sweepStartedAt !== null) {
          const sweepElapsed = (performance.now() - sweepStartedAt) / 1000
          uniforms.uSweep.value = 2.2 - sweepElapsed * 2.8
          uniforms.uSweepActive.value = sweepElapsed < 1.6 ? 1 : 0
          if (sweepElapsed >= 1.6) { sweepStartedAt = null; assemblyStartedAt = null }
        }
      }
      const activePointer = freezeRef.current ? new THREE.Vector2(0, 0) : target.current
      uniforms.uPointer.value.lerp(activePointer, 0.045)
      bust.rotation.y += ((freezeRef.current ? 0 : target.current.x * 0.36) - bust.rotation.y) * 0.035
      bust.rotation.x += ((freezeRef.current ? 0 : -target.current.y * 0.08) - bust.rotation.x) * 0.035
      if (points || fallbackPositions) {
        const revealTarget = revealRef.current ? 1 : 0
        uniforms.uReveal.value += (revealTarget - uniforms.uReveal.value) * 0.018
      }
      if (renderer) {
        renderer.render(scene, camera)
      } else if (fallbackContext && fallbackPositions && fallbackRandoms && fallbackLights && performance.now() - lastFallbackDraw > 36) {
        lastFallbackDraw = performance.now()
        const width = stage.clientWidth
        const height = stage.clientHeight
        const scale = Math.min(1.12, Math.max(0.78, height / 760)) * (height / 6.3)
        const turn = bust.rotation.y
        const revealAmount = uniforms.uReveal.value
        const time = uniforms.uTime.value
        fallbackContext.clearRect(0, 0, width, height)
        fallbackContext.globalCompositeOperation = 'lighter'
        for (let i = 0; i < DOT_COUNT; i += 2) {
          if (fallbackPositions[i * 3 + 2] < 0) continue
          const y = fallbackPositions[i * 3 + 1]
          const ease = revealAmount * Math.max(0, Math.min(1, (y + 2) / 4.1)) * 0.94
          const px = fallbackPositions[i * 3] * scale
          const pz = fallbackPositions[i * 3 + 2] * scale
          const x = (px * Math.cos(turn) + pz * Math.sin(turn)) * (1 - ease) + Math.sin(time * 0.7 + fallbackRandoms[i] * 10) * 0.8 * (1 - revealAmount)
          const screenX = width / 2 + x
          const screenY = height / 2 - y * scale * (1 - ease)
          const random = fallbackRandoms[i]
          const flight = Math.max(0, Math.min(1, (uniforms.uAssemble.value - random * 0.18)))
          const angle = random * Math.PI * 2
          const ringX = width / 2 + Math.cos(angle) * 16
          const ringY = height / 2 + Math.sin(angle) * 16
          const light = fallbackLights[i]
          const radius = (0.62 + random * 0.48) * (1 - revealAmount * 0.94)
          const drawX = ringX + (screenX - ringX) * flight
          const drawY = ringY + (screenY - ringY) * flight
          fallbackContext.fillStyle = `rgba(163, ${Math.round(9 + light * 9)}, ${Math.round(22 + light * 12)}, ${0.2 + light * 0.2})`
          fallbackContext.beginPath()
          fallbackContext.arc(drawX, drawY, radius, 0, Math.PI * 2)
          fallbackContext.fill()
        }
        fallbackContext.globalCompositeOperation = 'source-over'
      }
    }
    render()

    return () => {
      alive = false
      cancelAnimationFrame(animationFrame)
      resize.disconnect()
      stage.removeEventListener('pointermove', onPointer)
      stage.removeEventListener('pointerleave', onLeave)
      points?.geometry.dispose()
      material.dispose()
      renderer?.dispose()
      if (revealTimer.current) clearTimeout(revealTimer.current)
    }
  }, [])

  const toggleReveal = () => {
    const next = !revealed
    if (revealTimer.current) clearTimeout(revealTimer.current)
    if (next) {
      freezeRef.current = true
      target.current.set(0, 0)
      revealTimer.current = setTimeout(() => {
        revealRef.current = true
        setRevealed(true)
      }, 450)
    } else {
      revealRef.current = false
      freezeRef.current = false
      setRevealed(false)
    }
  }

  return (
    <main ref={stageRef} className={`particle-stage${revealed ? ' is-revealed' : ''}`}>
      <canvas ref={fallbackCanvasRef} className="particle-canvas particle-fallback" aria-hidden="true" />
      <canvas ref={canvasRef} className="particle-canvas" aria-hidden="true" />
      <div className="stage-grain" aria-hidden="true" />
      <div className="stage-dust" aria-hidden="true" />
      <div className="stage-word" aria-hidden="true">DEVELOPER</div>
      <div className="portrait-reveal" aria-hidden="true">
        <div className="portrait-art">
          <div className="portrait-hair" />
          <div className="portrait-head" />
          <div className="portrait-neck" />
          <div className="portrait-shirt" />
        </div>
      </div>
      {!ready && <div className="loader" aria-label={`Loading ${progress}%`}><span>{progress}%</span><i style={{ '--progress': `${progress * 3.6}deg` } as React.CSSProperties} /></div>}
      <button className="reveal-button" type="button" onClick={toggleReveal} disabled={!ready}>
        {revealed ? 'Back to dots' : 'Reveal'}
      </button>
    </main>
  )
}
