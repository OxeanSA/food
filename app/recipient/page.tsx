"use client"
import { useEffect, useMemo, useState } from 'react'
import DonationList from '../../components/DonationList'
import { acceptDonation, fetchDonations } from '../../lib/client'
import { Donation } from '../../lib/types'
import { haversineKm } from '../../lib/distance'

export default function RecipientPage() {
  const [donations, setDonations] = useState<Donation[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [foodType, setFoodType] = useState<string>('all')
  const [maxDistanceKm, setMaxDistanceKm] = useState<number>(25)
  const [coords, setCoords] = useState<{ lat: number; lng: number } | null>(null)

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => setCoords({ lat: pos.coords.latitude, lng: pos.coords.longitude }),
        () => setCoords(null),
        { enableHighAccuracy: true, timeout: 8000 }
      )
    }
  }, [])

  useEffect(() => {
    async function load() {
      setLoading(true)
      const res = await fetchDonations()
      if (res.ok) {
        setDonations(res.data)
      } else {
        setError(res.error ?? 'Failed to load donations')
      }
      setLoading(false)
    }
    load()
  }, [])

  const computed = useMemo(() => {
    const withDistance = donations.map(d => ({
      ...d,
      distanceKm: coords ? haversineKm(coords, d.location) : undefined
    }))
    const filtered = withDistance.filter(d => {
      const byType = foodType === 'all' || d.foodType === foodType
      const byDistance = coords ? ((d.distanceKm ?? Infinity) <= maxDistanceKm) : true
      const byStatus = d.status === 'Available'
      return byType && byDistance && byStatus
    })
    return filtered.sort((a, b) => (a.distanceKm ?? Infinity) - (b.distanceKm ?? Infinity))
  }, [donations, foodType, maxDistanceKm, coords])

  async function onAccept(id: string) {
    const res = await acceptDonation(id)
    if (res.ok) {
      setDonations(prev => prev.map(d => d.id === id ? { ...d, status: 'Claimed' } : d))
    } else {
      setError(res.error ?? 'Failed to accept donation')
    }
  }

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-semibold">Nearby Donations</h2>
      <div className="flex flex-wrap gap-3 items-end">
        <div>
          <label className="block text-sm mb-1">Food type</label>
          <select value={foodType} onChange={e => setFoodType(e.target.value)} className="border rounded px-2 py-1">
            <option value="all">All</option>
            <option value="Produce">Produce</option>
            <option value="Bakery">Bakery</option>
            <option value="Prepared">Prepared</option>
            <option value="Dairy">Dairy</option>
            <option value="Non-Perishable">Non-Perishable</option>
          </select>
        </div>
        <div>
          <label className="block text-sm mb-1">Max distance (km)</label>
          <input type="number" min={1} max={200} value={maxDistanceKm}
                 onChange={e => setMaxDistanceKm(Number(e.target.value))}
                 className="border rounded px-2 py-1 w-28" />
        </div>
      </div>
      {loading ? <p>Loading...</p> : (
        <DonationList donations={computed} onAccept={onAccept} />
      )}
      {error && <p className="text-red-700">{error}</p>}
    </div>
  )
}
