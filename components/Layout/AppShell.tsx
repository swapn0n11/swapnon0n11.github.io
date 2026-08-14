'use client'

import { useEffect, useState } from 'react'
import SignalIntro from './SignalIntro'

export default function AppShell({ children }: { children: React.ReactNode }) {
  const [ready, setReady] = useState(false)

  useEffect(() => {
    console.log(
      '%c PHANTOM_LABSS ',
      'background:#CAFF33;color:#020206;font-size:20px;font-weight:900;padding:8px 16px;'
    )
    console.log(
      '%c signal detected. you found the noise. ',
      'color:#CAFF33;font-size:12px;letter-spacing:4px;'
    )
    console.log(
      '%c → swapnonil.me | because people need <Privacy> ',
      'color:#8888AA;font-size:11px;letter-spacing:2px;'
    )
    console.log(
      '%c ♠ stay ghost ',
      'color:#CAFF33;font-size:11px;letter-spacing:4px;'
    )
  }, [])

  return (
    <>
      {!ready && <SignalIntro onComplete={() => setReady(true)} />}
      <div style={{
        opacity: ready ? 1 : 0,
        transition: 'opacity 0.8s ease',
        pointerEvents: ready ? 'auto' : 'none'
      }}>
        {children}
      </div>
    </>
  )
}
