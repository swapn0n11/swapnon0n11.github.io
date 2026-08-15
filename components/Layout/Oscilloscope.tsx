'use client'

import { useEffect, useRef } from 'react'

export default function Oscilloscope() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {

    if (window.innerWidth < 768) return

    const canvas = canvasRef.current!
    const ctx = canvas.getContext('2d')!

    let W = window.innerWidth
    let H = 80
    canvas.width = W
    canvas.height = H

    let scrollY = 0
    let mouseX = 0
    let mouseY = 0
    let targetFreq = 1
    let currentFreq = 1
    let targetAmp = 12
    let currentAmp = 12
    let phase = 0
    let animId: number

    const onScroll = () => {
      const velocity = Math.abs(window.scrollY - scrollY)
      scrollY = window.scrollY
      targetFreq = 1 + velocity * 0.08
      targetAmp = 12 + velocity * 0.5
    }

    const onMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX
      mouseY = e.clientY
      targetFreq = 1 + (mouseY / window.innerHeight) * 2
    }

    const onResize = () => {
      W = window.innerWidth
      canvas.width = W
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('mousemove', onMouseMove, { passive: true })
    window.addEventListener('resize', onResize)

    function animate() {
      animId = requestAnimationFrame(animate)

      // Lerp values
      currentFreq += (targetFreq - currentFreq) * 0.05
      currentAmp  += (targetAmp  - currentAmp)  * 0.05

      // Decay back to rest
      targetFreq = targetFreq + (1 - targetFreq) * 0.03
      targetAmp  = targetAmp  + (12 - targetAmp) * 0.03

      ctx.clearRect(0, 0, W, H)

      // Draw waveform
      ctx.beginPath()
      ctx.strokeStyle = 'rgba(202, 255, 51, 0.15)'
      ctx.lineWidth = 1

      for (let x = 0; x < W; x++) {
        const normalX = x / W
        const mouseInfluence = Math.exp(-Math.pow(normalX - mouseX / W, 2) * 20) * 8

        const y = H / 2 +
          Math.sin(normalX * Math.PI * 2 * currentFreq + phase) * currentAmp +
          Math.sin(normalX * Math.PI * 4 * currentFreq + phase * 1.3) * (currentAmp * 0.3) +
          mouseInfluence

        if (x === 0) ctx.moveTo(x, y)
        else ctx.lineTo(x, y)
      }

      ctx.stroke()

      // Second harmonic — even more subtle
      ctx.beginPath()
      ctx.strokeStyle = 'rgba(202, 255, 51, 0.06)'
      ctx.lineWidth = 1

      for (let x = 0; x < W; x++) {
        const normalX = x / W
        const y = H / 2 +
          Math.sin(normalX * Math.PI * 4 * currentFreq + phase * 0.7) * (currentAmp * 0.4)

        if (x === 0) ctx.moveTo(x, y)
        else ctx.lineTo(x, y)
      }

      ctx.stroke()
      phase += 0.015
    }

    animate()

    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('mousemove', onMouseMove)
      window.removeEventListener('resize', onResize)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="oscilloscope"
    />
  )
}