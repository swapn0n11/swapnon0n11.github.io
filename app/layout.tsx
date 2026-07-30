import type { Metadata } from 'next'
import { DM_Mono } from 'next/font/google'
import './globals.css'

const dmMono = DM_Mono({
  weight: ['300', '400', '500'],
  variable: '--font-mono-var',
  subsets: ['latin'],
})

export const metadata: Metadata = {
  title: 'Swapnonil Nandi — Founder @ Phantom Labss',
  description: 'Signal in the noise. Software developer, security researcher, founder of Phantom Labss. Building privacy-first products.',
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
      <body>{children}</body>
    </html>
  )
}