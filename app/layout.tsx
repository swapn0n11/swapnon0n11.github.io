import type { Metadata } from 'next'
import { DM_Mono } from 'next/font/google'
import './globals.css'
import CustomCursor from '@/components/Cursor/CustomCursor'
import LenisProvider from '@/components/Layout/Lenisprovider'
import NoiseField from '@/components/WebGL/NoiseField'
import Nav from '@/components/Layout/Nav'
import Footer from '@/components/Sections/Footer'
import PageTransition from '@/components/Layout/PageTransition'
import AppShell from '@/components/Layout/AppShell'
import Oscilloscope from '@/components/Layout/Oscilloscope'
import SignalStrength from '@/components/Layout/SignalStrength'

const dmMono = DM_Mono({
  weight: ['300', '400', '500'],
  variable: '--font-mono-var',
  subsets: ['latin'],
})

export const metadata: Metadata = {
  title: 'Swapnonil Nandi — Founder @ Phantom Labss',
  description: 'Signal in the noise. Software developer, security researcher, founder of Phantom Labss.',
  openGraph: {
    title: 'Swapnonil Nandi',
    description: 'Signal in the noise.',
    url: 'https://swapnonil.me',
    siteName: 'swapnonil.me',
    locale: 'en_US',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={dmMono.variable}>
      <body>
        <CustomCursor />
        <NoiseField />
        <Oscilloscope />
        <SignalStrength />
        <Nav />
        <LenisProvider>
          <AppShell>
            <PageTransition >
              {children}
            </PageTransition>
            <Footer />
          </AppShell>
        </LenisProvider>
      </body>
    </html>
  )
}