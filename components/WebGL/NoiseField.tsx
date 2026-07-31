'use client'

import { useEffect, useRef } from 'react'
import * as THREE from 'three'

export default function NoiseField() {
  const mountRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const mount = mountRef.current!
    const W = window.innerWidth
    const H = window.innerHeight

    // Scene
    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(75, W / H, 0.1, 1000)
    camera.position.z = 50

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
    renderer.setSize(W, H)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.setClearColor(0x000000, 0)
    mount.appendChild(renderer.domElement)

    // Particles
    const COUNT = 3000
    const positions = new Float32Array(COUNT * 3)
    const colors = new Float32Array(COUNT * 3)
    const sizes = new Float32Array(COUNT)
    const velocities: { x: number; y: number; z: number }[] = []

    // Signal color (acid green) #CAFF33
    const signalColor = new THREE.Color('#CAFF33')
    const muteColor = new THREE.Color('#1A1A24')

    for (let i = 0; i < COUNT; i++) {
      // Random sphere distribution
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)
      const r = 30 + Math.random() * 20

      positions[i * 3]     = r * Math.sin(phi) * Math.cos(theta)
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta)
      positions[i * 3 + 2] = r * Math.cos(phi)

      // Start muted
      colors[i * 3]     = muteColor.r
      colors[i * 3 + 1] = muteColor.g
      colors[i * 3 + 2] = muteColor.b

      sizes[i] = Math.random() * 2 + 0.5

      velocities.push({
        x: (Math.random() - 0.5) * 0.02,
        y: (Math.random() - 0.5) * 0.02,
        z: (Math.random() - 0.5) * 0.02,
      })
    }

    const geometry = new THREE.BufferGeometry()
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3))
    geometry.setAttribute('size', new THREE.BufferAttribute(sizes, 1))

    const material = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uMouse: { value: new THREE.Vector2(0, 0) },
        uSignal: { value: 0.0 },
      },
      vertexShader: `
        attribute float size;
        attribute vec3 color;
        varying vec3 vColor;
        uniform float uTime;
        uniform vec2 uMouse;
        uniform float uSignal;

        void main() {
          vColor = color;
          vec3 pos = position;

          // Subtle drift
          pos.x += sin(uTime * 0.3 + position.y * 0.05) * 0.3;
          pos.y += cos(uTime * 0.2 + position.x * 0.05) * 0.3;

          // Mouse repulsion
          vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
          float dist = distance(uMouse, vec2(mvPosition.x, mvPosition.y));
          float repulse = smoothstep(8.0, 0.0, dist);
          mvPosition.xy += normalize(mvPosition.xy - uMouse) * repulse * 3.0;

          gl_PointSize = size * (200.0 / -mvPosition.z) * (1.0 + repulse * 2.0);
          gl_Position = projectionMatrix * mvPosition;
        }
      `,
      fragmentShader: `
        varying vec3 vColor;

        void main() {
          float dist = length(gl_PointCoord - vec2(0.5));
          if (dist > 0.5) discard;
          float alpha = 1.0 - smoothstep(0.3, 0.5, dist);
          gl_FragColor = vec4(vColor, alpha * 0.8);
        }
      `,
      transparent: true,
      vertexColors: true,
      depthWrite: false,
    })

    const particles = new THREE.Points(geometry, material)
    scene.add(particles)

    // Mouse tracking
    let targetSignal = 0
    let currentSignal = 0
    const mouse = new THREE.Vector2()

    const onMouseMove = (e: MouseEvent) => {
      mouse.x = (e.clientX / W) * 2 - 1
      mouse.y = -(e.clientY / H) * 2 + 1
      targetSignal = 1.0

      // Bleed signal color on nearby particles
      const mx = (e.clientX / W - 0.5) * 60
      const my = -(e.clientY / H - 0.5) * 60

      for (let i = 0; i < COUNT; i++) {
        const px = positions[i * 3]
        const py = positions[i * 3 + 1]
        const dist = Math.sqrt((px - mx) ** 2 + (py - my) ** 2)
        const influence = Math.max(0, 1 - dist / 15)

        colors[i * 3]     = muteColor.r + (signalColor.r - muteColor.r) * influence
        colors[i * 3 + 1] = muteColor.g + (signalColor.g - muteColor.g) * influence
        colors[i * 3 + 2] = muteColor.b + (signalColor.b - muteColor.b) * influence
      }
      geometry.attributes.color.needsUpdate = true
    }

    const onMouseLeave = () => { targetSignal = 0 }

    window.addEventListener('mousemove', onMouseMove)
    window.addEventListener('mouseleave', onMouseLeave)

    // Resize
    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight
      camera.updateProjectionMatrix()
      renderer.setSize(window.innerWidth, window.innerHeight)
    }
    window.addEventListener('resize', onResize)

    // Animation loop
    const clock = new THREE.Clock()
    let animId: number

    function animate() {
      animId = requestAnimationFrame(animate)
      const elapsed = clock.getElapsedTime()

      // Lerp signal
      currentSignal += (targetSignal - currentSignal) * 0.05
      targetSignal *= 0.98 // decay

      material.uniforms.uTime.value = elapsed
      material.uniforms.uMouse.value.set(
        mouse.x * 30,
        mouse.y * 20
      )
      material.uniforms.uSignal.value = currentSignal

      // Slow rotation
      particles.rotation.y = elapsed * 0.03
      particles.rotation.x = elapsed * 0.01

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