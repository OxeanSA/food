\"use client\"
import { useEffect, useState } from 'react'

export type DonationFormData = {
  foodType: string
  quantity: string
  pickupDeadline: string
  location: { lat: number; lng: number; address?: string }
  imageDataUrl?: string
  contactName: string
  contactPhone: string
}

export default function DonationForm({ onSubmit }: { onSubmit: (data: DonationFormData) => Promise<void> }) {
  const [data, setData] = useState<DonationFormData>({
    foodType: 'Produce',
    quantity: '',
    pickupDeadline: '',
    location: { lat: 0, lng: 0, address: '' },
    imageDataUrl: undefined,
    contactName: '',
    contactPhone: '',
  })
  const [autoLocate, setAutoLocate] = useState(true)
  const [locError, setLocError] = useState<string | null>(null)
  const [posting, setPosting] = useState(false)

  useEffect(() => {
    if (autoLocate && navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => setData(d => ({ ...d, location: { lat: pos.coords.latitude, lng: pos.coords.longitude } })),
        () => setLocError('Unable to get location. Enter manually.'),
        { enableHighAccuracy: true, timeout: 8000 }
      )
    }
  }, [autoLocate])

  function handleFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => setData(d => ({ ...d, imageDataUrl: reader.result as string }))
    reader.readAsDataURL(file)
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault()
    setPosting(true)
    try {
      await onSubmit(data)
      setData(prev => ({ ...prev, quantity: '', pickupDeadline: '', imageDataUrl: undefined }))
    } finally {
      setPosting(false)
    }
  }

  return (
    <form onSubmit={submit} className="card p-4 space-y-4">
      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm mb-1">Food type</label>
          <select value={data.foodType} onChange={e => setData({ ...data, foodType: e.target.value })}
                  className="border rounded px-2 py-1 w-full">
            <option>Produce</option>
            <option>Bakery</option>
            <option>Prepared</option>
            <option>Dairy</option>
            <option>Non-Perishable</option>
          </select>
        </div>
        <div>
          <label className="block text-sm mb-1">Quantity</label>
          <input value={data.quantity} onChange={e => setData({ ...data, quantity: e.target.value })}
                 placeholder="e.g., 20 sandwiches, 5 trays"
                 className="border rounded px-2 py-1 w-full" required />
        </div>
      </div>
      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm mb-1">Pickup deadline</label>
          <input type="datetime-local" value={data.pickupDeadline}
                 onChange={e => setData({ ...data, pickupDeadline: e.target.value })}
                 className="border rounded px-2 py-1 w-full" required />
        </div>
        <div>
          <label className="block text-sm mb-1">Image (optional)</label>
          <input type="file" accept="image/*" onChange={handleFile} className="block w-full" />
          {data.imageDataUrl && <img src={data.imageDataUrl} alt="preview" className="mt-2 h-24 object-cover rounded" />}
        </div>
      </div>
      <fieldset className="space-y-2">
        <legend className="font-medium">Location</legend>
        <label className="flex items-center gap-2">
          <input type="checkbox" checked={autoLocate} onChange={e => setAutoLocate(e.target.checked)} />
          Use my current location
        </label>
        {!autoLocate && (
          <div className="grid sm:grid-cols-3 gap-3">
            <input type="number" step="any" placeholder="Latitude" value={data.location.lat}
                   onChange={e => setData({ ...data, location: { ...data.location, lat: Number(e.target.value) } })}
                   className="border rounded px-2 py-1" />
            <input type="number" step="any" placeholder="Longitude" value={data.location.lng}
                   onChange={e => setData({ ...data, location: { ...data.location, lng: Number(e.target.value) } })}
                   className="border rounded px-2 py-1" />
            <input type="text" placeholder="Address (optional)" value={data.location.address ?? ''}
                   onChange={e => setData({ ...data, location: { ...data.location, address: e.target.value } })}
                   className="border rounded px-2 py-1" />
          </div>
        )}
        {locError && <p className="text-sm text-red-700">{locError}</p>}
      </fieldset>
      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm mb-1">Contact name</label>
          <input value={data.contactName} onChange={e => setData({ ...data, contactName: e.target.value })}
                 className="border rounded px-2 py-1 w-full" required />
        </div>
        <div>
          <label className="block text-sm mb-1">Contact phone</label>
          <input value={data.contactPhone} onChange={e => setData({ ...data, contactPhone: e.target.value })}
                 className="border rounded px-2 py-1 w-full" required />
        </div>
      </div>
      <button type="submit" className="btn-primary" disabled={posting}>
        {posting ? 'Posting...' : 'Post Donation'}
      </button>
    </form>
  )
}
