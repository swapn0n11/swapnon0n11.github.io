import { NextResponse } from 'next/server'
import { sql } from '@/lib/db'

export async function GET() {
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
      LIMIT 5
    `

    const topCountries = await sql`
      SELECT country, COUNT(*) as views
      FROM events
      WHERE country != 'Unknown'
      GROUP BY country
      ORDER BY views DESC
      LIMIT 5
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
      LIMIT 5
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

    return NextResponse.json({
      totalViews: Number(totalViews.count),
      uniqueVisitors: Number(uniqueVisitors.count),
      topPages,
      topCountries,
      topDevices,
      topBrowsers,
      dailyViews,
    })
  } catch (err) {
    return NextResponse.json({ error: String(err) }, { status: 500 })
  }
}