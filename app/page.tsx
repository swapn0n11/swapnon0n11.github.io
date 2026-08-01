'use client'

import Hero from '@/components/Sections/Hero'
import ScrambleText from '@/components/Text/ScrambleText'

export default function Home() {
  return (
    <main style={{ position: 'relative', zIndex: 1 }}>
      <Hero />
      <div style={{
        height: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-start',
        justifyContent: 'center',
        padding: '0 4rem',
        gap: '1rem'
      }}>
        <ScrambleText
          text="SWAPNONIL NANDI"
          delay={0.2}
          duration={1.5}
          className="hero-name-test"
          as="h1"
        />
        <ScrambleText
          text="signal_in_the_noise"
          delay={0.8}
          duration={1.2}
          as="p"
        />
      </div>
    </main>
  )
}