'use client'

import { useEffect, useRef, useState } from 'react'

export default function SignalStrength() {
  const [strength, setStrength] = useState(0)
  const [section, setSection] = useState('NOISE')
  const rafRef = useRef<number | undefined>(undefined)

  const sections = [
    { id: 'hero', label: 'NOISE' },
    { id: 'projects', label: 'VERIFIED SIGNALS' },
    { id: 'about', label: 'SOURCE PROFILE' },
    { id: 'contact', label: 'OPEN CHANNEL' },
  ]

  useEffect(() => {
    function update() {
      const scrollTop = window.scrollY
      const docHeight = document.documentElement.scrollHeight - window.innerHeight
      const progress = Math.round((scrollTop / docHeight) * 100)
      setStrength(Math.min(progress, 100))

      // Detect current section
      for (const s of sections) {
        const el = document.getElementById(s.id) ?? document.querySelector(`.hero-section`)
        if (!el) continue
        const rect = el.getBoundingClientRect()
        if (rect.top <= window.innerHeight / 2 && rect.bottom >= window.innerHeight / 2) {
          setSection(s.label)
          break
        }
      }

      rafRef.current = requestAnimationFrame(update)
    }

    rafRef.current = requestAnimationFrame(update)
    return () => { if (rafRef.current) cancelAnimationFrame(rafRef.current) }
  }, [])

  const bars = 10
  const filled = Math.round((strength / 100) * bars)

  return (
    <div className="signal-strength-indicator">
      <div className="ssi-section">{section}</div>
      <div className="ssi-bar-wrap">
        <span className="ssi-label">SIGNAL</span>
        <div className="ssi-bars">
          {Array.from({ length: bars }).map((_, i) => (
            <div
              key={i}
              className={`ssi-bar ${i < filled ? 'ssi-bar-filled' : ''}`}
            />
          ))}
        </div>
        <span className="ssi-pct">{strength}%</span>
      </div>
    </div>
  )
}