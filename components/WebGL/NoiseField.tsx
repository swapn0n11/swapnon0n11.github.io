'use client'

import { useEffect, useRef } from 'react'
import * as THREE from 'three'

export default function NoiseField() {
  const mountRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (window.innerWidth < 768) return

    const mount = mountRef.current!
    let cancelled = false
    let cleanupThree: (() => void) | null = null

    const id = requestIdleCallback(() => {
      if (cancelled) return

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

      // Soft circle texture
      const canvas = document.createElement('canvas')
      canvas.width = 64
      canvas.height = 64
      const ctx = canvas.getContext('2d')!
      ctx.clearRect(0, 0, 64, 64)
      const gradient = ctx.createRadialGradient(32, 32, 0, 32, 32, 32)
      gradient.addColorStop(0, 'rgba(255,255,255,1)')
      gradient.addColorStop(0.3, 'rgba(255,255,255,0.8)')
      gradient.addColorStop(1, 'rgba(255,255,255,0)')
      ctx.fillStyle = gradient
      ctx.beginPath()
      ctx.arc(32, 32, 32, 0, Math.PI * 2)
      ctx.fill()
      const texture = new THREE.CanvasTexture(canvas)

      // Particles
      const COUNT = 2500
      const positions = new Float32Array(COUNT * 3)
      const colors = new Float32Array(COUNT * 3)
      const basePositions = new Float32Array(COUNT * 3)

      const signalColor = new THREE.Color('#CAFF33')
      const muteColor = new THREE.Color('#404060')

      for (let i = 0; i < COUNT; i++) {
        const theta = Math.random() * Math.PI * 2
        const phi = Math.acos(2 * Math.random() - 1)
        const r = 35 + Math.random() * 20

        const x = r * Math.sin(phi) * Math.cos(theta)
        const y = r * Math.sin(phi) * Math.sin(theta)
        const z = r * Math.cos(phi) - 20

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
        size: 1.5,
        map: texture,
        vertexColors: true,
        transparent: true,
        opacity: 0.4,
        depthWrite: false,
        alphaTest: 0.01,
      })

      // Group for rotation
      const group = new THREE.Group()
      group.add(new THREE.Points(geometry, material))
      scene.add(group)

      // Mouse
      const mouseNDC = new THREE.Vector2(0, 0)
      const raycaster = new THREE.Raycaster()
      const mousePlane = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0)
      const mouseWorld = new THREE.Vector3()

      const onMouseMove = (e: MouseEvent) => {
        mouseNDC.x = (e.clientX / W) * 2 - 1
        mouseNDC.y = -(e.clientY / H) * 2 + 1

        raycaster.setFromCamera(mouseNDC, camera)
        raycaster.ray.intersectPlane(mousePlane, mouseWorld)

        // Account for group rotation via worldToLocal
        const localMouse = group.worldToLocal(mouseWorld.clone())

        for (let i = 0; i < COUNT; i++) {
          const px = basePositions[i * 3]
          const py = basePositions[i * 3 + 1]
          const dist = Math.sqrt(
            (px - localMouse.x) ** 2 +
            (py - localMouse.y) ** 2
          )
          const influence = Math.max(0, 1 - dist / 14)

          colors[i * 3]     = muteColor.r + (signalColor.r - muteColor.r) * influence
          colors[i * 3 + 1] = muteColor.g + (signalColor.g - muteColor.g) * influence
          colors[i * 3 + 2] = muteColor.b + (signalColor.b - muteColor.b) * influence
        }
        geometry.attributes.color.needsUpdate = true
      }

      const onMouseLeave = () => {
        for (let i = 0; i < COUNT; i++) {
          colors[i * 3]     = muteColor.r
          colors[i * 3 + 1] = muteColor.g
          colors[i * 3 + 2] = muteColor.b
        }
        geometry.attributes.color.needsUpdate = true
      }

      window.addEventListener('mousemove', onMouseMove)
      window.addEventListener('mouseleave', onMouseLeave)

      const onResize = () => {
        camera.aspect = window.innerWidth / window.innerHeight
        camera.updateProjectionMatrix()
        renderer.setSize(window.innerWidth, window.innerHeight)
      }
      window.addEventListener('resize', onResize)

      const clock = new THREE.Timer()
      let animId: number

      function animate() {
        animId = requestAnimationFrame(animate)
        clock.update()
        const t = clock.getElapsed()

        // Particle drift
        for (let i = 0; i < COUNT; i++) {
          positions[i * 3]     = basePositions[i * 3]     + Math.sin(t * 0.4 + i * 0.1) * 1.2
          positions[i * 3 + 1] = basePositions[i * 3 + 1] + Math.cos(t * 0.3 + i * 0.1) * 1.2
          positions[i * 3 + 2] = basePositions[i * 3 + 2] + Math.sin(t * 0.5 + i * 0.1) * 0.8
        }
        geometry.attributes.position.needsUpdate = true

        // Slow planet rotation
        group.rotation.y += 0.0015
        group.rotation.x += 0.0005
        group.rotation.z += 0.0003

        // Camera orbit
        camera.position.x = Math.sin(t * 0.08) * 8
        camera.position.y = Math.cos(t * 0.03) * 4
        camera.position.z = 60
        camera.lookAt(scene.position)

        renderer.render(scene, camera)
      }
      animate()

      cleanupThree = () => {
        cancelAnimationFrame(animId)
        window.removeEventListener('mousemove', onMouseMove)
        window.removeEventListener('mouseleave', onMouseLeave)
        window.removeEventListener('resize', onResize)
        renderer.dispose()
        geometry.dispose()
        material.dispose()
        texture.dispose()
        mount.removeChild(renderer.domElement)
      }
    }, { timeout: 2000 })

    return () => {
      cancelled = true
      cancelIdleCallback(id)
      cleanupThree?.()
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
        display: typeof window !== 'undefined' && window.innerWidth < 768 ? 'none' : 'block'
      }}
    />
  )
}
