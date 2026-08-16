import type { Metadata } from 'next'
import { DM_Mono } from 'next/font/google'
import dynamic from 'next/dynamic'
import './globals.css'
import CustomCursor from '@/components/Cursor/CustomCursor'
import LenisProvider from '@/components/Layout/Lenisprovider'
import Nav from '@/components/Layout/Nav'
import Footer from '@/components/Sections/Footer'
import PageTransition from '@/components/Layout/PageTransition'
import AppShell from '@/components/Layout/AppShell'
import SignalStrength from '@/components/Layout/SignalStrength'
import NoiseField from '@/components/WebGL/NoiseField'


const NoiseField = dynamic(() => import('@/components/WebGL/NoiseField'), {
  ssr: false,
  loading: () => null
})

const Oscilloscope = dynamic(() => import('@/components/Layout/Oscilloscope'), {
  ssr: false,
  loading: () => null
})

const dmMono = DM_Mono({
  weight: ['300', '400', '500'],
  variable: '--font-mono-var',
  subsets: ['latin'],
})

export const metadata: Metadata = {
  title: 'Swapnonil Nandi — Signal in the Noise',
  description: 'Privacy-first systems builder. Founder @ Phantom Labss. Signal in the noise.',
  openGraph: {
    title: 'Swapnonil Nandi — Signal in the Noise',
    description: 'Privacy-first systems builder. Founder @ Phantom Labss.',
    url: 'https://swapnonil.me',
    siteName: 'swapnonil.me',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Swapnonil Nandi — Signal in the Noise',
    description: 'Privacy-first systems builder. Founder @ Phantom Labss.',
  }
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