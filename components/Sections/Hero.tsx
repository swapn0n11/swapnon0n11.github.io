'use client'

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import ScrambleText from '@/components/Text/ScrambleText'
import Link from 'next/link'

export default function Hero() {
  const lineRef = useRef<HTMLDivElement>(null)
  const metaRef = useRef<HTMLDivElement>(null)
  const ctaRef = useRef<HTMLDivElement>(null)
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.3 })

      tl.fromTo(lineRef.current,
        { scaleX: 0, transformOrigin: 'left' },
        { scaleX: 1, duration: 1.2, ease: 'expo.out' }
      )
      .fromTo(metaRef.current,
        { opacity: 0, y: 10 },
        { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' },
        '-=0.6'
      )
      .fromTo(ctaRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' },
        '-=0.3'
      )
      .fromTo(scrollRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 1, ease: 'power2.out' },
        '-=0.2'
      )
    })

    return () => ctx.revert()
  }, [])

  return (
    <section className="hero-section">

      {/* Top meta bar */}
      <div className="hero-meta" ref={metaRef}>
        <ScrambleText
          text="PHANTOM_LABSS // FOUNDER"
          delay={0.1}
          duration={1}
          className="hero-meta-text"
        />
        <ScrambleText
          text="AVAILABLE FOR HIRE"
          delay={0.3}
          duration={1}
          className="hero-meta-text hero-meta-signal"
        />
      </div>

      {/* Main name */}
      <div className="hero-name-wrap">
        <ScrambleText
          text="SWAPNONIL"
          delay={0.4}
          duration={1.8}
          className="hero-name"
          as="h1"
        />
        <div className="hero-name-row">
          <ScrambleText
            text="NANDI"
            delay={0.7}
            duration={1.8}
            className="hero-name hero-name-signal"
            as="span"
          />
          <div className="hero-role-wrap">
            <ScrambleText
              text="SOFTWARE DEVELOPER"
              delay={1.2}
              duration={1}
              className="hero-role"
            />
            <ScrambleText
              text="SECURITY RESEARCHER"
              delay={1.4}
              duration={1}
              className="hero-role"
            />
            <ScrambleText
              text="PRIVACY ADVOCATE"
              delay={1.6}
              duration={1}
              className="hero-role"
            />
          </div>
        </div>
      </div>

      {/* Divider line */}
      <div className="hero-line" ref={lineRef} />

      {/* Bottom CTA row */}
      <div className="hero-cta-row" ref={ctaRef}>
        <p className="hero-bio">
          Building privacy-first products at the intersection
          of security and human experience. Signal in the noise.
        </p>
        <div className="hero-cta-links">
          <Link href="/projects" className="cta-link" data-cursor>
            <span>VIEW WORK</span>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </Link>
          <Link href="/mail" className="cta-link cta-link-ghost" data-cursor>
            <span>CONTACT</span>
          </Link>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="hero-scroll" ref={scrollRef}>
        <div className="scroll-line" />
        <ScrambleText
          text="SCROLL"
          delay={2}
          duration={0.8}
          className="scroll-label"
        />
      </div>

    </section>
  )
}