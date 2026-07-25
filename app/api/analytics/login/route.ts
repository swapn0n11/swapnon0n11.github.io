import { NextRequest, NextResponse } from 'next/server'
import { signToken } from '@/lib/auth'

export async function POST(req: NextRequest) {
  const { uid, pwd } = await req.json()

  if (
    uid !== process.env.ADMIN_UID ||
    pwd !== process.env.ADMIN_PWD
  ) {
    return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 })
  }

  const token = await signToken(uid)
  return NextResponse.json({ token })
}