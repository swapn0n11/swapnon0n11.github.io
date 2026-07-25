import { NextRequest, NextResponse } from 'next/server'
import { sql } from '@/lib/db'
import { createHash } from 'crypto'

function getDevice(ua: string): string {
  if (/mobile|android|iphone|ipad/i.test(ua)) return 'mobile'
  if (/tablet/i.test(ua)) return 'tablet'
  return 'desktop'
}

function getBrowser(ua: string): string {
  if (/edg/i.test(ua)) return 'Edge'
  if (/chrome/i.test(ua)) return 'Chrome'
  if (/firefox/i.test(ua)) return 'Firefox'
  if (/safari/i.test(ua)) return 'Safari'
  if (/opera/i.test(ua)) return 'Opera'
  return 'Other'
}

function getOS(ua: string): string {
  if (/windows/i.test(ua)) return 'Windows'
  if (/android/i.test(ua)) return 'Android'
  if (/iphone|ipad/i.test(ua)) return 'iOS'
  if (/mac/i.test(ua)) return 'macOS'
  if (/linux/i.test(ua)) return 'Linux'
  return 'Other'
}

function getSessionId(ip: string, ua: string): string {
  const today = new Date().toISOString().split('T')[0]
  return createHash('sha256')
    .update(`${ip}${ua}${today}`)
    .digest('hex')
    .slice(0, 64)
}

export async function POST(req: NextRequest) {
  try {
    const { page, referrer } = await req.json()

    if (!page) return NextResponse.json({ error: 'Missing page' }, { status: 400 })

    const ua = req.headers.get('user-agent') || ''
    const ip = req.headers.get('x-forwarded-for')?.split(',')[0] || 'unknown'

    // Geo — Vercel injects this header automatically
    const country = req.headers.get('x-vercel-ip-country') || 'Unknown'

    const device  = getDevice(ua)
    const browser = getBrowser(ua)
    const os      = getOS(ua)
    const session = getSessionId(ip, ua)

    await sql`
      INSERT INTO events (type, page, referrer, country, device, browser, os, session_id)
      VALUES ('pageview', ${page}, ${referrer || ''}, ${country}, ${device}, ${browser}, ${os}, ${session})
    `

    return NextResponse.json({ ok: true })
  } catch (err) {
    return NextResponse.json({ error: String(err) }, { status: 500 })
  }
}