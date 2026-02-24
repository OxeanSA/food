import Link from 'next/link'
import ImpactCounter from '../components/ImpactCounter'

export default function HomePage() {
  return (
    <div className="space-y-8">
      <section className="text-center space-y-3">
        <h1 className="text-4xl md:text-5xl font-bold text-earth-green">FoodBridge</h1>
        <p className="text-lg text-neutral-700">Bridge surplus food from donors to nearby non-profits.</p>
        <div className="flex gap-3 justify-center">
          <Link href="/donor" className="btn-primary">I want to donate</Link>
          <Link href="/recipient" className="btn-secondary">I need donations</Link>
        </div>
      </section>
      <ImpactCounter />
    </div>
  )
}
