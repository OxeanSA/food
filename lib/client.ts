import { Donation, Stats } from './types'

export async function createDonation(data: any): Promise<{ ok: true } | { ok: false; error?: string }> {
  try {
    const res = await fetch('/api/donations', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    })
    if (!res.ok) return { ok: false, error: 'Request failed' }
    return { ok: true }
  } catch (e) {
    return { ok: false, error: 'Network error' }
  }
}

export async function fetchDonations(): Promise<{ ok: true; data: Donation[] } | { ok: false; error?: string }> {
  try {
    const res = await fetch('/api/donations')
    if (!res.ok) return { ok: false, error: 'Request failed' }
    const data = await res.json()
    return { ok: true, data }
  } catch {
    return { ok: false, error: 'Network error' }
  }
}

export async function acceptDonation(id: string): Promise<{ ok: true } | { ok: false; error?: string }> {
  try {
    const res = await fetch(`/api/donations/${id}/accept`, { method: 'POST' })
    if (!res.ok) return { ok: false, error: 'Request failed' }
    return { ok: true }
  } catch {
    return { ok: false, error: 'Network error' }
  }
}

export async function fetchStats(): Promise<{ ok: true; data: Stats } | { ok: false; error?: string }> {
  try {
    const res = await fetch('/api/stats')
    if (!res.ok) return { ok: false, error: 'Request failed' }
    const data = await res.json()
    return { ok: true, data }
  } catch {
    return { ok: false, error: 'Network error' }
  }
}
