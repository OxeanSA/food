import { Donation, Stats } from '../../lib/types'
import { haversineKm } from '../../lib/distance'
import crypto from 'crypto'

type DB = {
  donations: Donation[]
  stats: Stats
}

const db: DB = {
  donations: [],
  stats: {
    totalMeals: 0,
    totalDonations: 0,
    wasteReducedKg: 0
  }
}

export function listDonations(): Donation[] {
  return db.donations.slice().sort((a, b) => (a.distanceKm ?? 0) - (b.distanceKm ?? 0))
}

export function addDonation(input: Omit<Donation, 'id' | 'status'>): Donation {
  const id = crypto.randomUUID()
  const donation: Donation = { ...input, id, status: 'Available' }
  db.donations.push(donation)
  return donation
}

export function acceptDonationById(id: string): Donation | undefined {
  const d = db.donations.find(x => x.id === id)
  if (!d) return undefined
  d.status = 'Claimed'
  db.stats.totalDonations += 1
  db.stats.totalMeals += estimateMeals(d.quantity)
  db.stats.wasteReducedKg += estimateWasteKg(d.quantity)
  return d
}

export function getStats(): Stats {
  return db.stats
}

export function annotateDistances(origin?: { lat: number; lng: number }) {
  if (!origin) {
    db.donations.forEach(d => delete d.distanceKm)
    return
  }
  db.donations.forEach(d => d.distanceKm = haversineKm(origin, d.location))
}

function estimateMeals(quantity: string): number {
  const numbers = quantity.match(/\\d+/g)?.map(Number) ?? [1]
  const n = numbers.reduce((a, b) => a + b, 0)
  return Math.max(1, Math.round(n))
}

function estimateWasteKg(quantity: string): number {
  const numbers = quantity.match(/\\d+/g)?.map(Number) ?? [1]
  return Math.max(1, Math.round(numbers.reduce((a, b) => a + b, 0) * 0.3))
}
