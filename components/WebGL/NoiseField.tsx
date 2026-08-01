'use client'

import { useEffect, useRef } from 'react'
import * as THREE from 'three'

export default function NoiseField() {
  const mountRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const mount = mountRef.current!
    const W = window.innerWidth
    const H = window.innerHeight

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(75, W / H, 0.1, 1000)
    camera.position.z = 60

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
    renderer.setSize(W, H)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.setClearColor(0x000000, 0)
    mount.appendChild(renderer.domElement)

    // Particles
    const COUNT = 2500
    const positions = new Float32Array(COUNT * 3)
    const colors = new Float32Array(COUNT * 3)

    const signalColor = new THREE.Color('#CAFF33')
    const muteColor = new THREE.Color('#2a2a3a')

    const basePositions = new Float32Array(COUNT * 3)

    for (let i = 0; i < COUNT; i++) {
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)
      const r = 20 + Math.random() * 25

      const x = r * Math.sin(phi) * Math.cos(theta)
      const y = r * Math.sin(phi) * Math.sin(theta)
      const z = r * Math.cos(phi)

      positions[i * 3]     = x
      positions[i * 3 + 1] = y
      positions[i * 3 + 2] = z

      basePositions[i * 3]     = x
      basePositions[i * 3 + 1] = y
      basePositions[i * 3 + 2] = z

      colors[i * 3]     = muteColor.r
      colors[i * 3 + 1] = muteColor.g
      colors[i * 3 + 2] = muteColor.b
    }

    const geometry = new THREE.BufferGeometry()
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3))

    const material = new THREE.PointsMaterial({
      size: 0.35,
      vertexColors: true,
      transparent: true,
      opacity: 0.85,
      depthWrite: false,
    })

    const particles = new THREE.Points(geometry, material)
    scene.add(particles)

    // Mouse
    let mouseX = 0
    let mouseY = 0

    const onMouseMove = (e: MouseEvent) => {
      mouseX = (e.clientX / W - 0.5) * 60
      mouseY = -(e.clientY / H - 0.5) * 60

      // Color bleed
      for (let i = 0; i < COUNT; i++) {
        const px = positions[i * 3]
        const py = positions[i * 3 + 1]
        const dist = Math.sqrt((px - mouseX) ** 2 + (py - mouseY) ** 2)
        const influence = Math.max(0, 1 - dist / 12)

        colors[i * 3]     = muteColor.r + (signalColor.r - muteColor.r) * influence
        colors[i * 3 + 1] = muteColor.g + (signalColor.g - muteColor.g) * influence
        colors[i * 3 + 2] = muteColor.b + (signalColor.b - muteColor.b) * influence
      }
      geometry.attributes.color.needsUpdate = true
    }

    const onMouseLeave = () => {
      // Fade back to muted
      for (let i = 0; i < COUNT; i++) {
        colors[i * 3]     = muteColor.r
        colors[i * 3 + 1] = muteColor.g
        colors[i * 3 + 2] = muteColor.b
      }
      geometry.attributes.color.needsUpdate = true
    }

    window.addEventListener('mousemove', onMouseMove)
    window.addEventListener('mouseleave', onMouseLeave)

    // Resize
    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight
      camera.updateProjectionMatrix()
      renderer.setSize(window.innerWidth, window.innerHeight)
    }
    window.addEventListener('resize', onResize)

    // Animation
    const clock = new THREE.Clock()
    let animId: number

    function animate() {
      animId = requestAnimationFrame(animate)
      const t = clock.getElapsedTime()

      // Drift — update positions
      for (let i = 0; i < COUNT; i++) {
        positions[i * 3]     = basePositions[i * 3]     + Math.sin(t * 0.4 + i * 0.1) * 1.2
        positions[i * 3 + 1] = basePositions[i * 3 + 1] + Math.cos(t * 0.3 + i * 0.1) * 1.2
        positions[i * 3 + 2] = basePositions[i * 3 + 2] + Math.sin(t * 0.5 + i * 0.1) * 0.8
      }
      geometry.attributes.position.needsUpdate = true

      // Rotation
      particles.rotation.y = t * 0.08
      particles.rotation.x = t * 0.03

      renderer.render(scene, camera)
    }
    animate()

    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('mousemove', onMouseMove)
      window.removeEventListener('mouseleave', onMouseLeave)
      window.removeEventListener('resize', onResize)
      renderer.dispose()
      geometry.dispose()
      material.dispose()
      mount.removeChild(renderer.domElement)
    }
  }, [])

  return (
    <div
      ref={mountRef}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 0,
        pointerEvents: 'none',
      }}
    />
  )
}