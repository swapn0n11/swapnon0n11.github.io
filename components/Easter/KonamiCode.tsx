'use client'

import { useEffect, useState } from 'react'
import { gsap } from 'gsap'

const KONAMI = [
  'ArrowUp','ArrowUp',
  'ArrowDown','ArrowDown',
  'ArrowLeft','ArrowRight',
  'ArrowLeft','ArrowRight',
  'b','a'
]

export default function KonamiCode() {
  const [sequence, setSequence] = useState<string[]>([])
  const [activated, setActivated] = useState(false)

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      setSequence(prev => {
        const next = [...prev, e.key].slice(-10)
        if (next.join(',') === KONAMI.join(',')) {
          triggerKonami()
        }
        return next
      })
    }

    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  function triggerKonami() {
    if (activated) return
    setActivated(true)

    // Flash screen
    const flash = document.createElement('div')
    flash.style.cssText = `
      position:fixed;inset:0;z-index:9997;
      background:var(--signal);pointer-events:none;
      display:flex;align-items:center;justify-content:center;
      flex-direction:column;gap:1rem;
    `
    flash.innerHTML = `
      <div style="font-family:var(--font-display);font-size:clamp(2rem,8vw,6rem);font-weight:800;color:#020206;letter-spacing:-0.04em;text-align:center;line-height:1">
        SIGNAL<br/>UNLOCKED
      </div>
      <div style="font-family:var(--font-mono-var);font-size:0.7rem;letter-spacing:0.2em;color:#020206;opacity:0.7">
        // PHANTOM_LABSS SECRET MODE ACTIVATED
      </div>
    `
    document.body.appendChild(flash)

    gsap.timeline()
      .fromTo(flash, { opacity: 0 }, { opacity: 1, duration: 0.2 })
      .to(flash, { opacity: 0, duration: 0.6, delay: 1.5 })
      .then(() => {
        document.body.removeChild(flash)
        // Invert the noise field to acid green background
        document.documentElement.style.setProperty('--void', '#CAFF33')
        document.documentElement.style.setProperty('--signal', '#020206')
        document.documentElement.style.setProperty('--white', '#020206')
        document.documentElement.style.setProperty('--muted', '#1a1a1a')
        document.documentElement.style.setProperty('--static', 'rgba(0,0,0,0.15)')
        document.documentElement.style.setProperty('--noise', 'rgba(0,0,0,0.06)')

        // Reset after 10 seconds
        setTimeout(() => {
          document.documentElement.style.removeProperty('--void')
          document.documentElement.style.removeProperty('--signal')
          document.documentElement.style.removeProperty('--white')
          document.documentElement.style.removeProperty('--muted')
          document.documentElement.style.removeProperty('--static')
          document.documentElement.style.removeProperty('--noise')
          setActivated(false)
        }, 10000)
      })
  }

  return null
}