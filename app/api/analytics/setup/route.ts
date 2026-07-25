import { NextResponse } from 'next/server'
import { createSchema } from '@/lib/schema'

export async function GET() {
  try {
    await createSchema()
    return NextResponse.json({ ok: true, message: 'Schema created' })
  } catch (err) {
    return NextResponse.json({ error: String(err) }, { status: 500 })
  }
}