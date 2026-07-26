import { NextRequest, NextResponse } from 'next/server'
import { sql } from '@/lib/db'
import { verifyToken } from '@/lib/auth'

export async function GET(req: NextRequest) {
  const token = req.headers.get('authorization')?.replace('Bearer ', '')
  
  if (!token) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const valid = await verifyToken(token)
  if (!valid) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  try {
    const [totalViews] = await sql`
      SELECT COUNT(*) as count FROM events
    `

    const [uniqueVisitors] = await sql`
      SELECT COUNT(DISTINCT session_id) as count FROM events
    `

    const topPages = await sql`
      SELECT page, COUNT(*) as views
      FROM events
      GROUP BY page
      ORDER BY views DESC
      LIMIT 10
    `

    const topReferrers = await sql`
      SELECT referrer, COUNT(*) as count
      FROM events
      WHERE referrer != ''
      GROUP BY referrer
      ORDER BY count DESC
      LIMIT 10
    `

    const topCountries = await sql`
      SELECT country, COUNT(*) as views
      FROM events
      GROUP BY country
      ORDER BY views DESC
      LIMIT 10
    `

    const topDevices = await sql`
      SELECT device, COUNT(*) as count
      FROM events
      GROUP BY device
      ORDER BY count DESC
    `

    const topBrowsers = await sql`
      SELECT browser, COUNT(*) as count
      FROM events
      GROUP BY browser
      ORDER BY count DESC
    `

    const topOS = await sql`
      SELECT os, COUNT(*) as count
      FROM events
      GROUP BY os
      ORDER BY count DESC
    `

    const dailyViews = await sql`
      SELECT 
        DATE(created_at) as date,
        COUNT(*) as views,
        COUNT(DISTINCT session_id) as visitors
      FROM events
      WHERE created_at >= NOW() - INTERVAL '30 days'
      GROUP BY DATE(created_at)
      ORDER BY date ASC
    `

    const recentEvents = await sql`
      SELECT page, device, browser, os, country, created_at
      FROM events
      ORDER BY created_at DESC
      LIMIT 20
    `

    return NextResponse.json({
      totalViews: Number(totalViews.count),
      uniqueVisitors: Number(uniqueVisitors.count),
      topPages,
      topReferrers,
      topCountries,
      topDevices,
      topBrowsers,
      topOS,
      dailyViews,
      recentEvents,
    })
  } catch (err) {
    return NextResponse.json({ error: String(err) }, { status: 500 })
  }
}