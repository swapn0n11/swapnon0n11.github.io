'use client'

import Hero from '@/components/Sections/Hero'
import Signal from '@/components/Sections/Signal'
import Projects from '@/components/Sections/Projects'
//import ScrambleText from '@/components/Text/ScrambleText'
import About from '@/components/Sections/About'
import Contact from '@/components/Sections/Contact'

export default function Home() {
  return (
    <main style={{ position: 'relative', zIndex: 1 }}>
      <Hero />
      <Signal />
      <Projects />
      <About />
      <Contact />
    </main>
  )
}