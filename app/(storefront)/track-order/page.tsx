import type { Metadata } from 'next'
import Link from 'next/link'
import { TrackOrderForm } from '@/components/storefront/TrackOrderForm'

export const metadata: Metadata = {
  title: 'Track Order',
  description: 'Check the status of your URBANOVA order.',
}

export default function TrackOrderPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-16">
      <div className="text-center mb-10">
        <h1 className="font-headline text-display-md uppercase text-brand-black">Track Your Order</h1>
        <p className="mt-2 font-body text-brand-black/60 text-sm">
          Enter your order number and the phone number you used at checkout.
        </p>
      </div>

      <TrackOrderForm />

      <div className="mt-12 text-center">
        <Link href="/shop" className="text-xs font-body uppercase tracking-widest text-brand-red hover:underline">
          ← Back to Shop
        </Link>
      </div>
    </div>
  )
}
