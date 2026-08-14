'use client'

import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'

const SECRET_MESSAGES = [
  '> ACCESSING PHANTOM_LABSS SECURE CHANNEL...',
  '> IDENTITY: SWAPNONIL NANDI',
  '> CLEARANCE: LEVEL 5 — SIGNAL ARCHITECT',
  '> MISSION: BUILD PRIVACY-FIRST SYSTEMS',
  '> STATUS: ACTIVE — TRANSMITTING',
  '> MESSAGE: "The best encryption is invisibility."',
  '> PHANTOM_LABSS: Because people need <Privacy>',
  '> CHANNEL CLOSING IN 5 SECONDS...',
  '> STAY GHOST. ♠',
]

export default function SecretTerminal() {
  const [buffer, setBuffer] = useState('')
  const [visible, setVisible] = useState(false)
  const [lines, setLines] = useState<string[]>([])
  const termRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      // Don't trigger if typing in input/textarea
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement
      ) return

      setBuffer(prev => {
        const next = (prev + e.key).slice(-7)
        if (next === 'phantom') activateTerminal()
        return next
      })
    }

    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  async function activateTerminal() {
    if (visible) return
    setVisible(true)
    setLines([])

    gsap.fromTo(termRef.current,
      { y: -100, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.5, ease: 'expo.out' }
    )

    // Print messages one by one
    for (let i = 0; i < SECRET_MESSAGES.length; i++) {
      await delay(i === 0 ? 200 : 400)
      setLines(prev => [...prev, SECRET_MESSAGES[i]])
    }

    // Close after last message
    await delay(3000)
    gsap.to(termRef.current, {
      y: -100, opacity: 0,
      duration: 0.4, ease: 'power2.in',
      onComplete: () => {
        setVisible(false)
        setLines([])
      }
    })
  }

  if (!visible) return null

  return (
    <div ref={termRef} className="secret-terminal">
      <div className="st-header">
        <div className="st-dots">
          <span className="si-terminal-dot red" style={{width:8,height:8,borderRadius:'50%',background:'#ff5f57',display:'inline-block'}} />
          <span className="si-terminal-dot" style={{width:8,height:8,borderRadius:'50%',background:'#ffbd2e',display:'inline-block',margin:'0 4px'}} />
          <span className="si-terminal-dot" style={{width:8,height:8,borderRadius:'50%',background:'#28c840',display:'inline-block'}} />
        </div>
        <span className="st-title">phantom_secure_channel.exe</span>
      </div>
      <div className="st-body">
        {lines.map((line, i) => (
          <div key={i} className="st-line">
            <span className={`
              ${line.includes('PHANTOM_LABSS') ? 'st-signal' : ''}
              ${line.includes('STAY GHOST') ? 'st-signal st-large' : ''}
              ${line.includes('MESSAGE') ? 'st-white' : ''}
            `}>
              {line}
            </span>
          </div>
        ))}
        {lines.length < SECRET_MESSAGES.length && (
          <span className="si-cursor">█</span>
        )}
      </div>
    </div>
  )
}

function delay(ms: number) {
  return new Promise(resolve => setTimeout(resolve, ms))
}