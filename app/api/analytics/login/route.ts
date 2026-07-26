import { NextRequest, NextResponse } from 'next/server'
import { signToken } from '@/lib/auth'

export async function POST(req: NextRequest) {
  try {
    const { uid, pwd } = await req.json()

    const validUid = uid === process.env.ADMIN_UID
    const validPwd = pwd === process.env.ADMIN_PWD

    if (!validUid || !validPwd) {
      return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 })
    }

    const token = await signToken(uid)
    return NextResponse.json({ token })
  } catch (err) {
    return NextResponse.json({ error: String(err) }, { status: 500 })
  }
}