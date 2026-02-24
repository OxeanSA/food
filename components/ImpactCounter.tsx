import { useEffect, useState } from 'react'
import { fetchStats } from '../lib/client'

type Stats = {
  totalMeals: number
  totalDonations: number
  wasteReducedKg: number
}

export default function ImpactCounter() {
  const [stats, setStats] = useState<Stats | null>(null)

  useEffect(() => {
    fetchStats().then(res => {
      if (res.ok) setStats(res.data)
    })
  }, [])

  return (
    <section className="grid sm:grid-cols-3 gap-4">
      <div className="card p-5 text-center">
        <div className="text-3xl font-bold text-earth-green">{stats?.totalMeals ?? 0}</div>
        <div className="text-neutral-600">Total meals saved</div>
      </div>
      <div className="card p-5 text-center">
        <div className="text-3xl font-bold text-earth-orange">{stats?.totalDonations ?? 0}</div>
        <div className="text-neutral-600">Donations completed</div>
      </div>
      <div className="card p-5 text-center">
        <div className="text-3xl font-bold">{stats?.wasteReducedKg ?? 0} kg</div>
        <div className="text-neutral-600">Food waste reduced</div>
      </div>
    </section>
  )
}
