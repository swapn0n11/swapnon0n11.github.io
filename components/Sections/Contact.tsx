'use client'

import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
gsap.registerPlugin(ScrollTrigger)

type Phase = 'idle' | 'flying' | 'envelope' | 'wobble' | 'sending' | 'tick' | 'done'

const socials = [
  { label: 'EMAIL', value: 'contact@swapnonil.me', href: 'mailto:contact@swapnonil.me' },
  { label: 'GITHUB', value: 'swapn0n11', href: 'https://github.com/swapn0n11' },
  { label: 'LINKEDIN', value: 'swapnon11', href: 'https://linkedin.com/in/swapnon11' },
  { label: 'TWITTER', value: 'swapn_n11', href: 'https://x.com/swapn_n11' },
  { label: 'LINKTREE', value: 'swapn0n11', href: 'https://linktr.ee/swapn0n11' },
  { label: 'CARD', value: 'swapnonil.me/card', href: '/card' },
]

function delay(ms: number) {
  return new Promise(resolve => setTimeout(resolve, ms))
}

export default function Contact() {
  const sectionRef = useRef<HTMLElement>(null)
  const leftRef = useRef<HTMLDivElement>(null)
  const rightRef = useRef<HTMLDivElement>(null)
  const lineRef = useRef<HTMLDivElement>(null)
  const formRef = useRef<HTMLFormElement>(null)
  const [phase, setPhase] = useState<Phase>('idle')
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle')

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(lineRef.current,
        { scaleX: 0, transformOrigin: 'left' },
        {
          scaleX: 1, duration: 1.4, ease: 'expo.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
          }
        }
      )
      gsap.fromTo(leftRef.current,
        { opacity: 0, x: -40 },
        {
          opacity: 1, x: 0,
          duration: 1, ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
          }
        }
      )
      gsap.fromTo(rightRef.current,
        { opacity: 0, x: 40 },
        {
          opacity: 1, x: 0,
          duration: 1, ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
          }
        }
      )
    })
    return () => ctx.revert()
  }, [])

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (phase !== 'idle') return

    const form = formRef.current!
    const data = {
      name: (form.elements.namedItem('name') as HTMLInputElement).value,
      email: (form.elements.namedItem('email') as HTMLInputElement).value,
      subject: (form.elements.namedItem('subject') as HTMLInputElement).value,
      message: (form.elements.namedItem('message') as HTMLTextAreaElement).value,
    }

    setPhase('flying')
    await delay(420)
    setPhase('envelope')
    await delay(450)
    setPhase('wobble')
    await delay(1050)
    setPhase('sending')

    const res = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    })

    await delay(340)
    setPhase('tick')
    setStatus(res.ok ? 'success' : 'error')
    await delay(2500)
    setPhase('done')
    await delay(350)
    setPhase('idle')
    if (res.ok) form.reset()
  }

  return (
    <section ref={sectionRef} id="contact" className="contact-section">

      {/* Top line */}
      <div ref={lineRef} className="signal-top-line" />

      {/* Tag */}
      <div className="signal-tag" style={{ opacity: 1 }}>
        <span className="signal-tag-dot" />
        <span>// OPEN CHANNEL</span>
      </div>

      {/* Title */}
      <h2 className="contact-title">
        LET'S OPEN A<br />
        <span className="text-signal">CHANNEL.</span>
      </h2>

      {/* Two column grid */}
      <div className="contact-grid">

        {/* Left — socials */}
        <div ref={leftRef} className="contact-left">
          <p className="contact-sub">
            Open for signal acquisition —
            collaborations, research, and
            systems worth building.
          </p>

          <div className="contact-links">
            {socials.map(({ label, value, href }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith('http') ? '_blank' : undefined}
                rel="noopener noreferrer"
                className="contact-link-row"
                data-cursor
              >
                <span className="contact-link-label">{label}</span>
                <div className="contact-link-line" />
                <span className="contact-link-value">{value}</span>
                <span className="contact-link-arrow">↗</span>
              </a>
            ))}
          </div>

          {/* Availability */}
          <div className="contact-avail">
            <div className="contact-avail-dot" />
            <span>OPEN FOR FREELANCE & COLLABORATIONS</span>
          </div>

        </div>

        {/* Right — form */}
        <div ref={rightRef} className="contact-right">
          <div className="contact-form-label">// SEND A MESSAGE</div>
          <div className="contact-form-sub">→ contact@swapnonil.me</div>

          <form ref={formRef} onSubmit={handleSubmit} className="contact-form-v2">

            <div className="cfv2-row">
              <div className="cfv2-group">
                <label className="cfv2-label">NAME</label>
                <input
                  name="name" type="text"
                  placeholder="Your name"
                  className="cfv2-input" required
                />
              </div>
              <div className="cfv2-group">
                <label className="cfv2-label">EMAIL</label>
                <input
                  name="email" type="email"
                  placeholder="your@email.com"
                  className="cfv2-input" required
                />
              </div>
            </div>

            <div className="cfv2-group">
              <label className="cfv2-label">SUBJECT</label>
              <input
                name="subject" type="text"
                placeholder="What's this about?"
                className="cfv2-input" required
              />
            </div>

            <div className="cfv2-group">
              <label className="cfv2-label">MESSAGE</label>
              <textarea
                name="message"
                placeholder="What's on your mind?"
                rows={5}
                className="cfv2-input cfv2-textarea"
                required
              />
            </div>

            {/* Honeypot */}
            <input type="checkbox" name="botcheck" style={{ display: 'none' }} tabIndex={-1} aria-hidden="true" />

            {/* Submit button */}
            <button
              type="submit"
              className="cfv2-submit"
              disabled={phase !== 'idle' && phase !== 'done'}
            >
              <div className="cfv2-icon-wrap">
                {/* Plane */}
                <span className={`cfv2-icon cfv2-plane ${phase === 'flying' ? 'fly-out' : ''}`}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z" />
                  </svg>
                </span>
                {/* Envelope */}
                <span className={`cfv2-icon cfv2-envelope
                  ${phase === 'envelope' ? 'env-in' : ''}
                  ${phase === 'wobble' ? 'env-wobble' : ''}
                  ${phase === 'sending' ? 'env-out' : ''}
                `}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
                  </svg>
                </span>
                {/* Tick */}
                <span className={`cfv2-icon cfv2-tick ${phase === 'tick' ? 'tick-in' : ''}`}>
                  <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
                    <circle cx="11" cy="11" r="10" fill="rgba(202,255,51,0.18)" stroke="#CAFF33" strokeWidth="1.5" />
                    <polyline
                      className={`tick-path ${phase === 'tick' ? 'draw' : ''}`}
                      points="6,11 9.5,14.5 16,8"
                      fill="none" stroke="#CAFF33" strokeWidth="2.2"
                      strokeLinecap="round" strokeLinejoin="round"
                      strokeDasharray="40" strokeDashoffset="40"
                    />
                  </svg>
                </span>
              </div>

              <span className={`cfv2-label-text
                ${phase === 'flying' ? 'fade-out' : ''}
                ${phase === 'tick' || phase === 'done' ? (status === 'success' ? 'label-success' : 'label-error') : ''}
              `}>
                {phase === 'tick' || phase === 'done'
                  ? status === 'success' ? 'MESSAGE SENT!' : 'FAILED. RETRY?'
                  : 'SEND MESSAGE'}
              </span>
            </button>

          </form>
        </div>

      </div>

    </section>
  )
}