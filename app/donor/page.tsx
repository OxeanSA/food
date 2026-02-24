\"use client\"
import { useEffect, useState } from 'react'
import DonationForm, { DonationFormData } from '../../components/DonationForm'
import { createDonation } from '../../lib/client'

export default function DonorPage() {
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function handleSubmit(data: DonationFormData) {
    setError(null)
    const res = await createDonation(data)
    if (res.ok) {
      setSubmitted(true)
    } else {
      setError(res.error ?? 'Failed to post donation')
    }
  }

  useEffect(() => {
    if (submitted) {
      const timer = setTimeout(() => setSubmitted(false), 4000)
      return () => clearTimeout(timer)
    }
  }, [submitted])

  return (
    <div className=\"grid md:grid-cols-2 gap-6\">
      <div className=\"space-y-4\">
        <h2 className=\"text-2xl font-semibold\">List Surplus Food</h2>
        <p className=\"text-neutral-700\">Provide details so nearby organizations can claim your donation.</p>
        <DonationForm onSubmit={handleSubmit} />
        {submitted && <p className=\"text-green-700\">Donation posted successfully.</p>}
        {error && <p className=\"text-red-700\">{error}</p>}
      </div>
      <aside className=\"card p-4\">
        <h3 className=\"font-semibold mb-2\">Tips for donors</h3>
        <ul className=\"list-disc pl-6 text-sm text-neutral-700 space-y-1\">
          <li>Package food safely and label allergens.</li>
          <li>Set a realistic pickup window.</li>
          <li>Provide a contact number for coordination.</li>
        </ul>
      </aside>
    </div>
  )
}
