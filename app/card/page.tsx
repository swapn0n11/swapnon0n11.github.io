'use client'

import { useState } from 'react'
import Link from 'next/link'

type SavePhase = 'idle' | 'flip' | 'compress' | 'fly' | 'done'

export default function Card() {
  const [phase, setPhase] = useState<SavePhase>('idle')

  async function saveContact() {
    if (phase !== 'idle') return

    setPhase('flip')
    await delay(600)
    setPhase('compress')
    await delay(400)
    setPhase('fly')

    const vcard = `BEGIN:VCARD
VERSION:3.0
FN:Swapnonil Nandi
N:Nandi;Swapnonil;;;
ORG:Phantom Labss
TITLE:Founder
EMAIL;TYPE=INTERNET:contact@swapnonil.me
URL:https://swapnonil.me
X-SOCIALPROFILE;type=github:https://github.com/swapn0n11
X-SOCIALPROFILE;type=linkedin:https://linkedin.com/in/swapnon11
NOTE:Because people need <Privacy>
END:VCARD`

    const blob = new Blob([vcard], { type: 'text/vcard' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'swapnonil-nandi.vcf'
    a.click()
    URL.revokeObjectURL(url)

    await delay(600)
    setPhase('done')
    await delay(800)
    setPhase('idle')
  }

  return (
    <main className="card-v2-main">

      {/* Back link */}
      <Link href="/" className="card-v2-back">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
          <path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z"/>
        </svg>
        BACK
      </Link>

      {/* Brand mark */}
      <div className="card-v2-brand">
        <div className="nav-signal-dot" />
        <span>PHANTOM_LABSS</span>
      </div>

      {/* Card wrap — animates on save */}
      <div className={`card-v2-wrap
        ${phase === 'flip' ? 'cv2-flip' : ''}
        ${phase === 'compress' ? 'cv2-compress' : ''}
        ${phase === 'fly' ? 'cv2-fly' : ''}
        ${phase === 'done' ? 'cv2-done' : ''}
      `}>
        <div className="card-v2">

          {/* Corner decoration */}
          <div className="cv2-corner cv2-corner-tl" />
          <div className="cv2-corner cv2-corner-tr" />
          <div className="cv2-corner cv2-corner-bl" />
          <div className="cv2-corner cv2-corner-br" />

          {/* Top row */}
          <div className="cv2-top">
            <span className="cv2-org">PHANTOM_LABSS // FOUNDER</span>
            <div className="cv2-status">
              <div className="nav-signal-dot" />
              <span>AVAILABLE</span>
            </div>
          </div>

          {/* Name */}
          <div className="cv2-name-wrap">
            <h1 className="cv2-name">SWAPNONIL</h1>
            <h1 className="cv2-name cv2-name-signal">NANDI</h1>
          </div>

          {/* Role */}
          <div className="cv2-role">SOFTWARE DEVELOPER / SECURITY RESEARCHER</div>

          {/* Divider */}
          <div className="cv2-divider" />

          {/* Contacts */}
          <div className="cv2-contacts">
            <a href="mailto:contact@swapnonil.me" className="cv2-contact-row" data-cursor>
              <span className="cv2-contact-label">EMAIL</span>
              <div className="cv2-contact-line" />
              <span className="cv2-contact-value">contact@swapnonil.me</span>
              <span className="cv2-contact-arrow">↗</span>
            </a>
            <a href="https://swapnonil.me" target="_blank" rel="noopener" className="cv2-contact-row" data-cursor>
              <span className="cv2-contact-label">WEB</span>
              <div className="cv2-contact-line" />
              <span className="cv2-contact-value">swapnonil.me</span>
              <span className="cv2-contact-arrow">↗</span>
            </a>
            <a href="https://github.com/swapn0n11" target="_blank" rel="noopener" className="cv2-contact-row" data-cursor>
              <span className="cv2-contact-label">GITHUB</span>
              <div className="cv2-contact-line" />
              <span className="cv2-contact-value">swapn0n11</span>
              <span className="cv2-contact-arrow">↗</span>
            </a>
          </div>

          {/* vCard overlay */}
          <div className={`cv2-vcard-overlay ${phase === 'compress' || phase === 'fly' ? 'visible' : ''}`}>
            <svg viewBox="0 0 24 24" fill="none" width="48" height="48">
              <rect x="3" y="4" width="18" height="16" rx="2" stroke="#CAFF33" strokeWidth="1.5"/>
              <circle cx="9" cy="10" r="2" stroke="#CAFF33" strokeWidth="1.2"/>
              <path d="M5 17c0-2 1.8-3 4-3s4 1 4 3" stroke="#CAFF33" strokeWidth="1.2" strokeLinecap="round"/>
              <path d="M15 9h3M15 12h2" stroke="#CAFF33" strokeWidth="1.2" strokeLinecap="round"/>
            </svg>
            <span className="cv2-vcard-label">.VCF</span>
          </div>

        </div>
      </div>

      {/* Save button */}
      <button
        className={`cv2-save-btn ${phase === 'done' ? 'saved' : ''}`}
        onClick={saveContact}
        disabled={phase !== 'idle'}
        data-cursor
      >
        {phase === 'done' ? '✓ CONTACT SAVED' : '↓ SAVE CONTACT'}
      </button>

      {/* Social row */}
      <div className="cv2-social-row">
        {[
          { href: 'https://github.com/swapn0n11', label: 'GITHUB' },
          { href: 'https://linkedin.com/in/swapnon11', label: 'LINKEDIN' },
          { href: 'https://x.com/swapn_n11', label: 'X / TWITTER' },
          { href: 'https://linktr.ee/swapn0n11', label: 'LINKTREE' },
        ].map(({ href, label }) => (
          <a key={label} href={href} target="_blank" rel="noopener" className="cv2-social-btn" data-cursor>
            {label}
          </a>
        ))}
      </div>

      {/* Footer tag */}
      <div className="cv2-footer-tag">
        SIGNAL IN THE NOISE ✦ TAP · SHARE · CONNECT
      </div>

    </main>
  )
}

function delay(ms: number) {
  return new Promise(resolve => setTimeout(resolve, ms))
}