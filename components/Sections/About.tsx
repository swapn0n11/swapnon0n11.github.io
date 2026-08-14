'use client'

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import ScrambleText from '@/components/Text/ScrambleText'

gsap.registerPlugin(ScrollTrigger)

const stats = [
  { value: '2+', label: 'YEARS BUILDING' },
  { value: '10+', label: 'PROJECTS SHIPPED' },
  { value: '01', label: 'MISSION' },
]

const stack = [
  'NEXT.JS', 'TYPESCRIPT', 'THREE.JS',
  'PYTHON', 'GSAP', 'TAILWIND',
  'NEON', 'VERCEL', 'LINUX',
  'SECURITY', 'PRIVACY', 'AI/ML',
]

export default function About() {
  const sectionRef = useRef<HTMLElement>(null)
  const leftRef = useRef<HTMLDivElement>(null)
  const rightRef = useRef<HTMLDivElement>(null)
  const lineRef = useRef<HTMLDivElement>(null)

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

      // Stats count up
      document.querySelectorAll('.about-stat-val').forEach((el) => {
        gsap.fromTo(el,
          { opacity: 0, y: 20 },
          {
            opacity: 1, y: 0,
            duration: 0.8, ease: 'power3.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 60%',
            }
          }
        )
      })

      // Stack chips stagger
      gsap.fromTo('.stack-chip',
        { opacity: 0, y: 10 },
        {
          opacity: 1, y: 0,
          stagger: 0.05,
          duration: 0.5,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 50%',
          }
        }
      )

    })

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} className="about-section">

      {/* Top line */}
      <div ref={lineRef} className="signal-top-line" />

      {/* Section tag */}
      <div className="signal-tag" style={{ opacity: 1 }}>
        <span className="signal-tag-dot" />
        <span>// SOURCE PROFILE</span>
      </div>

      {/* Two column */}
      <div className="about-grid">

        {/* Left — identity */}
        <div ref={leftRef} className="about-left">
          <h2 className="about-title">
            BUILDING THE<br />
            <span className="text-signal">INVISIBLE.</span>
          </h2>
          <p className="about-bio">
            Solo founder based in India.
            I build products that protect people — not exploit them.
            Phantom Labss is my vehicle for that mission.
          </p>
          <p className="about-bio">
            My work sits at the intersection of security research,
            frontend engineering, and AI. I believe the best
            technology is the kind you don't have to think about —
            it just works, and it keeps you safe doing it.
          </p>

          {/* Stats */}
          <div className="about-stats">
            {stats.map(({ value, label }) => (
              <div key={label} className="about-stat">
                <div className="about-stat-val">{value}</div>
                <div className="about-stat-label">{label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Right — technical */}
        <div ref={rightRef} className="about-right">

          <div className="about-right-block">
            <div className="about-block-label">// CURRENT FOCUS</div>
            <ScrambleText
              text="PRIVACY-FIRST AI MEMORY ARCHITECTURE"
              delay={0.2}
              duration={1.2}
              className="about-focus-text"
            />
          </div>

          <div className="about-right-block">
            <div className="about-block-label">// STACK</div>
            <div className="stack-grid">
              {stack.map(item => (
                <span key={item} className="stack-chip">{item}</span>
              ))}
            </div>
          </div>

          <div className="about-right-block">
            <div className="about-block-label">// CURRENTLY</div>
            <div className="about-currently">
              <div className="about-currently-row">
                <span className="about-currently-dot" />
                <span>Transmitting: Phantom Labss</span>
              </div>
              <div className="about-currently-row">
                <span className="about-currently-dot" />
                <span>Channel: Open for collaborations</span>
              </div>
              <div className="about-currently-row">
                <span className="about-currently-dot about-currently-dot-muted" />
                <span>Origin: India -{'>'} Global</span>
              </div>
            </div>
          </div>

        </div>
      </div>

    </section>
  )
}