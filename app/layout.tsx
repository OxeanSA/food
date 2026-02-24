import './globals.css'
import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'FoodBridge',
  description: 'Connecting food donors with nearby non-profits',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-dvh bg-earth-beige text-neutral-800">
        <header className="sticky top-0 z-10 bg-earth-beige/80 backdrop-blur border-b border-neutral-200">
          <div className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between">
            <Link href="/" className="text-2xl font-semibold text-earth-green">FoodBridge</Link>
            <nav className="flex gap-4">
              <Link href="/donor" className="hover:text-earth-green">Donor</Link>
              <Link href="/recipient" className="hover:text-earth-green">Recipient</Link>
            </nav>
          </div>
        </header>
        <main className="mx-auto max-w-6xl px-4 py-6">{children}</main>
        <footer className="mx-auto max-w-6xl px-4 py-8 text-sm text-neutral-600">
          Built with care to reduce food waste and feed communities.
        </footer>
      </body>
    </html>
  )
}
