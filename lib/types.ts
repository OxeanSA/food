export type DonationStatus = 'Available' | 'Claimed' | 'Collected'

export type Donation = {
  id: string
  foodType: string
  quantity: string
  pickupDeadline: string
  location: { lat: number; lng: number; address?: string }
  imageDataUrl?: string
  contactName: string
  contactPhone: string
  status: DonationStatus
  distanceKm?: number
}

export type Stats = {
  totalMeals: number
  totalDonations: number
  wasteReducedKg: number
}
