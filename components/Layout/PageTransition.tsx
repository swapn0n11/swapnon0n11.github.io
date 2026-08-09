'use client'

import { useEffect, useRef } from 'react'
import { usePathname } from 'next/navigation'
import { gsap } from 'gsap'

export default function PageTransition({
  children
}: {
  children: React.ReactNode
}) {
  const pathname = usePathname()
  const overlayRef = useRef<HTMLDivElement>(null)
  const isFirst = useRef(true)

  useEffect(() => {
    // Skip first render
    if (isFirst.current) {
      isFirst.current = false
      return
    }

    const overlay = overlayRef.current!

    gsap.timeline()
      .set(overlay, {
        display: 'block',
        scaleY: 0,
        transformOrigin: 'bottom'
      })
      .to(overlay, {
        scaleY: 1,
        duration: 0.35,
        ease: 'expo.in'
      })
      .to(overlay, {
        scaleY: 0,
        transformOrigin: 'top',
        duration: 0.35,
        ease: 'expo.out',
        delay: 0.05
      })
      .set(overlay, { display: 'none' })

  }, [pathname])

  // Entry animation on first load
  useEffect(() => {
    const overlay = overlayRef.current!
    gsap.set(overlay, { display: 'none' })
  }, [])

  return (
    <>
      <div ref={overlayRef} className="page-overlay" />
      {children}
    </>
  )
}