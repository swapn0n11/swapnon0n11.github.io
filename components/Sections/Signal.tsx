'use client'

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function Signal() {
  const sectionRef = useRef<HTMLElement>(null)
  const lineRef = useRef<HTMLDivElement>(null)
  const textRef = useRef<HTMLDivElement>(null)
  const tagRef = useRef<HTMLDivElement>(null)
  const counterRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {

      // Line expands on scroll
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

      // Words reveal one by one
      const words = textRef.current?.querySelectorAll('.signal-word') as NodeListOf<Element> | null
      gsap.fromTo(words,
        { y: '100%', opacity: 0 },
        {
          y: '0%', opacity: 1,
          duration: 1, ease: 'expo.out',
          stagger: 0.08,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
          }
        }
      )

      // Tag fades in
      gsap.fromTo(tagRef.current,
        { opacity: 0, x: -20 },
        {
          opacity: 1, x: 0,
          duration: 0.8, ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 60%',
          }
        }
      )

      // Counter counts up
      gsap.to(
        { val: 0 },
        {
          val: 100,
          duration: 2,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 60%',
          },
          onUpdate: function () {
            if (counterRef.current) {
              counterRef.current.textContent =
                Math.round(this.targets()[0].val) + '%'
            }
          }
        }
      )

      // Horizontal scroll text on scroll
      gsap.to('.signal-marquee-inner', {
        x: '-50%',
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1,
        }
      })

    })

    return () => ctx.revert()
  }, [])

  const statement = [
    'PRIVACY', 'IS', 'NOT', 'A',
    'FEATURE.', "IT'S", 'THE', 'FOUNDATION.'
  ]

  return (
    <section ref={sectionRef} className="signal-section">

      {/* Top line */}
      <div ref={lineRef} className="signal-top-line" />

      {/* Section tag */}
      <div ref={tagRef} className="signal-tag">
        <span className="signal-tag-dot" />
        <span>// PHILOSOPHY</span>
      </div>

      {/* Main statement */}
      <div ref={textRef} className="signal-text">
        {statement.map((word, i) => (
          <div key={i} className="signal-word-wrap">
            <span
              className={`signal-word ${word === 'FOUNDATION.' ? 'signal-word-accent' : ''}`}
            >
              {word}
            </span>
          </div>
        ))}
      </div>

      {/* Bottom row */}
      <div className="signal-bottom">
        <div className="signal-counter-wrap">
          <div ref={counterRef} className="signal-counter">0%</div>
          <div className="signal-counter-label">
            PRIVACY-FIRST<br />BY DESIGN
          </div>
        </div>

        <div className="signal-desc">
          <p>
            Every product I build starts with one question:
            what does the user <em>not</em> need to give up?
            Security without surveillance. Experience without exposure.
          </p>
          <div className="signal-tags">
            {['ZERO-KNOWLEDGE', 'SIGNAL RESEARCH', 'PRIVACY-FIRST', 'HUMAN-CENTERED'].map(t => (
              <span key={t} className="signal-chip">{t}</span>
            ))}
          </div>
        </div>
      </div>

      {/* Marquee */}
      <div className="signal-marquee">
        <div className="signal-marquee-inner">
          {Array.from({ length: 6 }).map((_, i) => (
            <span key={i} className="signal-marquee-item">
              SIGNAL IN THE NOISE
              <span className="signal-marquee-dot">✦</span>
            </span>
          ))}
        </div>
      </div>

    </section>
  )
}