'use client'

import { useEffect, useRef, useState } from 'react'

interface NoiseCardProps {
  id: string
  name: string
  tags: string[]
  desc: string
  status: string
  year: string
  link: string
}

const statusColors: Record<string, string> = {
  ACTIVE: '#CAFF33',
  LIVE: '#CAFF33',
  COMPLETE: '#8888AA',
}

export default function NoiseCard({ id, name, tags, desc, status, year, link }: NoiseCardProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const cardRef = useRef<HTMLAnchorElement>(null)
  const animRef = useRef<number | undefined>(undefined)
  const [revealed, setRevealed] = useState(false)
  const [revealing, setRevealing] = useState(false)
  const opacityRef = useRef(1)

  useEffect(() => {
    const canvas = canvasRef.current!
    const ctx = canvas.getContext('2d')!
    canvas.width = 380
    canvas.height = 300

    function drawNoise(opacity: number) {
      const imageData = ctx.createImageData(380, 300)
      const data = imageData.data

      for (let i = 0; i < data.length; i += 4) {
        const v = Math.random() * 255
        data[i]     = v * 0.15      // R — dark tinted
        data[i + 1] = v * 0.18      // G — slight green tint
        data[i + 2] = v * 0.12      // B
        data[i + 3] = opacity * 255 // Alpha
      }

      ctx.putImageData(imageData, 0, 0)
    }

    let running = true
    function animate() {
      if (!running) return
      drawNoise(opacityRef.current)
      animRef.current = requestAnimationFrame(animate)
    }
    animate()

    return () => {
      running = false
      if (animRef.current) cancelAnimationFrame(animRef.current)
    }
  }, [])

  function handleMouseEnter() {
    if (revealed) return
    setRevealing(true)

    // Fade out noise
    const start = performance.now()
    const duration = 600

    function fadeOut(now: number) {
      const progress = Math.min((now - start) / duration, 1)
      opacityRef.current = 1 - progress

      if (progress < 1) {
        requestAnimationFrame(fadeOut)
      } else {
        setRevealed(true)
        opacityRef.current = 0
      }
    }
    requestAnimationFrame(fadeOut)
  }

  function handleMouseLeave() {
    if (!revealed) return
    setRevealed(false)
    setRevealing(false)

    // Fade noise back in
    const start = performance.now()
    const duration = 400

    function fadeIn(now: number) {
      const progress = Math.min((now - start) / duration, 1)
      opacityRef.current = progress

      if (progress < 1) {
        requestAnimationFrame(fadeIn)
      }
    }
    requestAnimationFrame(fadeIn)
  }

  return (
    <a
      ref={cardRef}
      href={link}
      target="_blank"
      rel="noopener"
      className={`project-card ${revealed ? 'pc-revealed' : ''} ${revealing ? 'pc-revealing' : ''}`}
      data-cursor
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {/* Noise overlay */}
      <div className={`pc-noise-overlay ${revealed ? 'pc-noise-hidden' : ''}`}>
        <canvas
          ref={canvasRef}
          className="pc-noise-canvas"
        />
        <div className="pc-noise-label">
          <span className="pc-noise-id">{id}</span>
          <span className="pc-noise-status">// ENCRYPTED</span>
          <span className="pc-noise-hint">▸ HOVER TO DECRYPT</span>
        </div>
      </div>

      {/* Content — revealed on hover */}
      <div className={`pc-content ${revealed ? 'pc-content-visible' : ''}`}>
        <div className="pc-top">
          <span className="pc-id">{id}</span>
          <span className="pc-status" style={{ color: statusColors[status] }}>
            ● {status}
          </span>
        </div>
        <h3 className="pc-name">{name}</h3>
        <div className="pc-tags">
          {tags.map(tag => (
            <span key={tag} className="pc-tag">{tag}</span>
          ))}
        </div>
        <div className="pc-divider" />
        <p className="pc-desc">{desc}</p>
        <div className="pc-footer">
          <span className="pc-year">{year}</span>
          <span className="pc-arrow">↗</span>
        </div>
      </div>
    </a>
  )
}