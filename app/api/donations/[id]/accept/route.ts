import { NextRequest, NextResponse } from 'next/server'
import { acceptDonationById } from '../../../_store'

export async function POST(_: NextRequest, { params }: { params: { id: string } }) {
  const d = acceptDonationById(params.id)
  if (!d) return NextResponse.json({ error: 'Not found' }, { status: 404 })
  return NextResponse.json({ ok: true })
}
