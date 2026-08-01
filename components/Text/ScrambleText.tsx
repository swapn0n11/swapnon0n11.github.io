'use client'

import { JSX, useEffect, useRef, useState } from 'react'

const CHARS = '!<>-_\\/[]{}—=+*^?#@$%&0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ'

function scramble(target: string, progress: number): string {
  return target
    .split('')
    .map((char, i) => {
      if (char === ' ') return ' '
      if (i < Math.floor(progress * target.length)) return char
      return CHARS[Math.floor(Math.random() * CHARS.length)]
    })
    .join('')
}

interface ScrambleTextProps {
  text: string
  trigger?: boolean
  delay?: number
  duration?: number
  className?: string
  as?: keyof JSX.IntrinsicElements
}

export default function ScrambleText({
  text,
  trigger = true,
  delay = 0,
  duration = 1.5,
  className = '',
  as: Tag = 'span',
}: ScrambleTextProps) {
  const [displayed, setDisplayed] = useState(text)
  const [started, setStarted] = useState(false)
  const rafRef = useRef<number | undefined>(undefined)
  const startTimeRef = useRef<number | undefined>(undefined)

  useEffect(() => {
    if (!trigger) return

    const timeout = setTimeout(() => {
      setStarted(true)
      startTimeRef.current = performance.now()

      function tick(now: number) {
        const elapsed = (now - (startTimeRef.current ?? now)) / 1000
        const progress = Math.min(elapsed / duration, 1)

        setDisplayed(scramble(text, progress))

        if (progress < 1) {
          rafRef.current = requestAnimationFrame(tick)
        } else {
          setDisplayed(text)
        }
      }

      rafRef.current = requestAnimationFrame(tick)
    }, delay * 1000)

    return () => {
      clearTimeout(timeout)
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
    }
  }, [trigger, text, delay, duration])

  return (
    // @ts-ignore
    <Tag className={className} style={{ fontFamily: 'var(--font-mono-var)' }}>
      {displayed}
    </Tag>
  )
}