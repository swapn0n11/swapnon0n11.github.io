'use client'

import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'

const SCAN_LINES = [
  { text: 'INITIALIZING SIGNAL DETECTION...', delay: 0 },
  { text: 'SCANNING FREQUENCY RANGE...', delay: 0.4 },
  { text: 'NOISE FLOOR DETECTED', delay: 0.8 },
  { text: 'ISOLATING SIGNAL...', delay: 1.2 },
  { text: 'SIGNAL STRENGTH: 12%', delay: 1.6 },
  { text: 'SIGNAL STRENGTH: 47%', delay: 2.0 },
  { text: 'SIGNAL STRENGTH: 89%', delay: 2.4 },
  { text: 'LOCK ACQUIRED', delay: 2.8 },
  { text: 'IDENTITY CONFIRMED: SWAPNONIL NANDI', delay: 3.2 },
]

export default function SignalIntro({ onComplete }: { onComplete: () => void }) {
  const containerRef = useRef<HTMLDivElement>(null)
  const progressRef = useRef<HTMLDivElement>(null)
  const [lines, setLines] = useState<string[]>([])
  const [strength, setStrength] = useState(0)
  const [phase, setPhase] = useState<'scanning' | 'locked' | 'revealing'>('scanning')

  useEffect(() => {
    // Don't show intro if already seen this session
    if (sessionStorage.getItem('signal_acquired')) {
      onComplete()
      return
    }

    let mounted = true

    async function runSequence() {
      // Add scan lines one by one
      for (const line of SCAN_LINES) {
        await delay(line.delay * 1000 - (SCAN_LINES[SCAN_LINES.indexOf(line) - 1]?.delay ?? 0) * 1000)
        if (!mounted) return
        setLines(prev => [...prev, line.text])

        // Update strength bar
        if (line.text.includes('12%')) setStrength(12)
        if (line.text.includes('47%')) setStrength(47)
        if (line.text.includes('89%')) setStrength(89)
        if (line.text.includes('LOCK ACQUIRED')) {
          setStrength(100)
          setPhase('locked')
        }
      }

      await delay(800)
      if (!mounted) return
      setPhase('revealing')

      // Reveal animation
      gsap.to(containerRef.current, {
        opacity: 0,
        duration: 0.8,
        ease: 'power2.in',
        onComplete: () => {
          sessionStorage.setItem('signal_acquired', 'true')
          onComplete()
        }
      })
    }

    runSequence()
    return () => { mounted = false }
  }, [onComplete])

  return (
    <div ref={containerRef} className="signal-intro">

      {/* Scanline effect */}
      <div className="si-scanline" />

      {/* Top bar */}
      <div className="si-topbar">
        <span className="si-topbar-left">PHANTOM_LABSS // SIGNAL DETECTION v1.0</span>
        <span className="si-topbar-right">
          {new Date().toISOString().slice(0, 19).replace('T', ' ')} UTC
        </span>
      </div>

      {/* Main terminal */}
      <div className="si-terminal">

        {/* Header */}
        <div className="si-terminal-header">
          <div className="si-terminal-dot red" />
          <div className="si-terminal-dot yellow" />
          <div className="si-terminal-dot green" />
          <span className="si-terminal-title">signal_detection.exe</span>
        </div>

        {/* Terminal body */}
        <div className="si-terminal-body">
          {lines.map((line, i) => (
            <div key={i} className="si-line">
              <span className="si-prompt">{'>'}</span>
              <span className={`si-line-text ${
                line.includes('LOCK ACQUIRED') ? 'si-line-success' :
                line.includes('IDENTITY') ? 'si-line-identity' :
                line.includes('STRENGTH') ? 'si-line-strength' : ''
              }`}>
                {line}
              </span>
              {i === lines.length - 1 && phase === 'scanning' && (
                <span className="si-cursor">█</span>
              )}
            </div>
          ))}
        </div>

        {/* Signal strength bar */}
        <div className="si-strength-wrap">
          <span className="si-strength-label">SIGNAL</span>
          <div className="si-strength-track">
            <div
              className="si-strength-fill"
              style={{ width: `${strength}%` }}
            />
          </div>
          <span className="si-strength-pct">{strength}%</span>
        </div>

      </div>

      {/* Bottom coordinates */}
      <div className="si-coords">
        <span>LAT: 20.5937° N</span>
        <span>LON: 78.9629° E</span>
        <span>ORIGIN: IN</span>
        <span>TARGET: GLOBAL</span>
      </div>

    </div>
  )
}

function delay(ms: number) {
  return new Promise(resolve => setTimeout(resolve, ms))
}