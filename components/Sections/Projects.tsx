'use client'

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import NoiseCard from '@/components/projects/NoiseCard'

gsap.registerPlugin(ScrollTrigger)

const projects = [
  {
    id: '01',
    name: 'Phantom Labss',
    tags: ['AI', 'PRIVACY', 'TYPESCRIPT'],
    desc: 'The lab behind the AI coding agent with persistent, continuously learning memory. Free for developers, monetized via enterprise.',
    status: 'ONGOING',
    year: '2030',
    link: 'https://phantomlabss.dev',
  },
  {
    id: '02',
    name: 'swapnonil.me',
    tags: ['NEXT.JS', 'THREE.JS', 'GSAP'],
    desc: 'This site. Built with signal in the noise as the creative direction. Custom analytics, WebGL, award-worthy interactions.',
    status: 'LIVE',
    year: '2026',
    link: 'https://swapnonil.me',
  },
  {
    id: '03',
    name: 'Smart Sentinel',
    tags: ['ML', 'OBD-II', 'PYTHON'],
    desc: 'OBD-II telemetry + ML anomaly detection. Real-time vehicle health monitoring with predictive failure analysis.',
    status: 'COMPLETE',
    year: '2025',
    link: 'https://github.com/swapn0n11/smart_sentinel',
  },
  {
    id: '04',
    name: 'NFC Smart Lock',
    tags: ['NFC', 'HARDWARE', 'SECURITY'],
    desc: 'DIY NFC-based smart lock system. Privacy-first home security without cloud dependency.',
    status: 'COMPLETE',
    year: '2025',
    link: 'https://github.com/swapn0n11/nfc_smart_lock',
  },
  {
    id: '05',
    name: 'Phantom Analytics',
    tags: ['NEXT.JS', 'NEON', 'PRIVACY'],
    desc: 'Custom privacy-first analytics engine. Zero third-party tracking. Built from scratch, lives on this site.',
    status: 'LIVE',
    year: '2026',
    link: 'https://swapnonil.me/stats',
  },
]

export default function Projects() {
  const sectionRef = useRef<HTMLElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const titleRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Title reveal
      gsap.fromTo(titleRef.current,
        { opacity: 0, y: 40 },
        {
          opacity: 1, y: 0,
          duration: 1, ease: 'expo.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
          }
        }
      )

      // Horizontal scroll
      const track = trackRef.current!
      const totalWidth = track.scrollWidth - window.innerWidth

      gsap.to(track, {
        x: -totalWidth,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: () => `+=${totalWidth}`,
          scrub: 1,
          pin: true,
          anticipatePin: 1,
          pinSpacing: true,
          invalidateOnRefresh: true,
        }
      })

      // Cards stagger reveal
      gsap.fromTo('.project-card',
        { opacity: 0, y: 30 },
        {
          opacity: 1, y: 0,
          duration: 0.8,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 60%',
          }
        }
      )
    })

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} id="projects" className="projects-section">

      {/* Section header */}
      <div ref={titleRef} className="projects-header">
        <div className="signal-tag" style={{ opacity: 1 }}>
          <span className="signal-tag-dot" />
          <span>// SELECTED WORK</span>
        </div>
        <div className="projects-header-row">
          <h2 className="projects-title">VERIFIED SIGNALS</h2>
          <div className="projects-count">
            <span className="projects-count-num">0{projects.length}</span>
            <span className="projects-count-label">TOTAL</span>
          </div>
        </div>
      </div>

      {/* Horizontal scroll track */}
      <div ref={trackRef} className="projects-track">
        {projects.map((project) => (
          <NoiseCard
            key={project.id}
            {...project}
          />
        ))}
      </div>

    </section>
  )
}