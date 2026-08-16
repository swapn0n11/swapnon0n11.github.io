'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import ScrambleText from '@/components/Text/ScrambleText'

gsap.registerPlugin(ScrollTrigger)

export default function Nav() {
  const navRef = useRef<HTMLElement>(null)
  const pathname = usePathname()
  const [visible, setVisible] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const nav = navRef.current!

    // Hide on hero, show after scroll
    ScrollTrigger.create({
      start: '80px top',
      onEnter: () => setVisible(true),
      onLeaveBack: () => setVisible(false),
    })

    return () => ScrollTrigger.getAll().forEach(t => t.kill())
  }, [])

  useEffect(() => {
    gsap.to(navRef.current, {
      y: visible ? 0 : -80,
      opacity: visible ? 1 : 0,
      duration: 0.6,
      ease: 'power3.out',
    })
  }, [visible])

  return (
    <>
      <nav ref={navRef} className="nav" style={{ opacity: 0, transform: 'translateY(-80px)' }}>
        <div className="nav-inner">

          {/* Brand */}
          <Link href="/" className="nav-brand" data-cursor>
            <div className="nav-signal-dot" />
            <ScrambleText
              text="SN"
              delay={0}
              duration={0.8}
              className="nav-brand-text"
            />
          </Link>

          {/* Desktop links */}
          <div className="nav-links">
            {[
              { href: '#projects', label: 'VERIFIED SIGNALS' },
              { href: '#contact', label: 'OPEN CHANNEL' },
              { href: '/card', label: 'CARD' },
            ].map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                className={`nav-link ${pathname === href ? 'nav-link-active' : ''}`}
                data-cursor
              >
                <ScrambleText text={label} delay={0} duration={0.6} />
              </Link>
            ))}
          </div>

          {/* Status */}
          <div className="nav-status">
            <div className="nav-status-dot" />
            <span className="nav-status-text">AVAILABLE</span>
          </div>

          {/* Mobile menu button */}
          <button
            aria-label="Toggle menu"
            className={`nav-hamburger ${menuOpen ? 'open' : ''}`}
            onClick={() => setMenuOpen(!menuOpen)}
            data-cursor
          >
            <span /><span /><span />
          </button>

        </div>
      </nav>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="mobile-menu" onClick={() => setMenuOpen(false)}>
          <div className="mobile-menu-inner">
            {[
              { href: '/', label: 'HOME' },
              { href: '#projects', label: 'VERIFIED SIGNALS' },
              { href: '#contact', label: 'OPEN CHANNEL' },
              { href: '/card', label: 'CARD' },
            ].map(({ href, label }) => (
              <Link key={href} href={href} className="mobile-link" data-cursor>
                <ScrambleText text={label} delay={0} duration={0.5} />
              </Link>
            ))}
          </div>
        </div>
      )}
    </>
  )
}