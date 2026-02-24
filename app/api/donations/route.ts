import { NextRequest, NextResponse } from 'next/server'
import { addDonation, annotateDistances, listDonations } from '../_store'

export async function GET(req: NextRequest) {
  const lat = req.nextUrl.searchParams.get('lat')
  const lng = req.nextUrl.searchParams.get('lng')
  if (lat && lng) {
    annotateDistances({ lat: Number(lat), lng: Number(lng) })
  } else {
    annotateDistances(undefined)
  }
  return NextResponse.json(listDonations())
}

export async function POST(req: NextRequest) {
  const body = await req.json()
  const donation = addDonation(body)
  return NextResponse.json(donation, { status: 201 })
}
