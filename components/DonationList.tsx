import { Donation } from '../lib/types'

export default function DonationList({ donations, onAccept }: { donations: Donation[], onAccept: (id: string) => void }) {
  if (donations.length === 0) {
    return <p className="text-neutral-600">No donations match your filters right now.</p>
  }
  return (
    <ul className="grid gap-3">
      {donations.map(d => (
        <li key={d.id} className="card p-4 flex gap-4">
          {d.imageDataUrl && <img src={d.imageDataUrl} alt="" className="h-20 w-20 object-cover rounded" />}
          <div className="flex-1">
            <div className="flex items-center gap-2">
              <span className="font-semibold">{d.foodType}</span>
              <span className="text-xs px-2 py-0.5 rounded-full border">
                {d.status}
              </span>
            </div>
            <div className="text-sm text-neutral-700">
              <div>Quantity: {d.quantity}</div>
              <div>Pickup by: {new Date(d.pickupDeadline).toLocaleString()}</div>
              {typeof d.distanceKm === 'number' && <div>Distance: {d.distanceKm.toFixed(1)} km</div>}
            </div>
          </div>
          <div className="flex flex-col items-end gap-2">
            {d.status === 'Available' ? (
              <button className="btn-primary" onClick={() => onAccept(d.id)}>Accept Donation</button>
            ) : (
              <span className="text-sm text-neutral-600">Claimed</span>
            )}
            {d.status !== 'Available' && (
              <div className="text-sm text-neutral-700">
                <div>Contact: {d.contactName}</div>
                <div>Phone: {d.contactPhone}</div>
              </div>
            )}
          </div>
        </li>
      ))}
    </ul>
  )
}
