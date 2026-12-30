'use client'

import { useState } from 'react'
import { formatPrice } from '@/lib/format'
import type { TrackedOrder } from '@/lib/track-order'

const STATUS_STEPS = [
  { key: 'pending_payment', label: 'Payment Pending', description: 'Order created, awaiting MoMo payment transfer.' },
  { key: 'paid', label: 'Payment Verified', description: 'Payment confirmed by URBANOVA team.' },
  { key: 'packed', label: 'Order Packed', description: 'Your streetwear pieces are packed and ready.' },
  { key: 'shipped', label: 'Out for Delivery', description: 'With courier on the way to your delivery zone.' },
  { key: 'delivered', label: 'Delivered', description: 'Order successfully delivered to customer.' },
]

const inputClass =
  'w-full border border-brand-black/20 bg-transparent px-4 py-3 text-sm font-body text-brand-black placeholder:text-brand-black/40 focus:outline-none focus:border-brand-black rounded'
const labelClass = 'mb-1.5 block text-xs font-body uppercase tracking-widest text-brand-black/60'

export function TrackOrderForm() {
  const [orderNumber, setOrderNumber] = useState('')
  const [phone, setPhone] = useState('')
  const [order, setOrder] = useState<TrackedOrder | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setError(null)
    setOrder(null)
    try {
      const res = await fetch('/api/track-order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ orderNumber, phone }),
      })
      const data = await res.json().catch(() => null)
      if (res.ok && data) setOrder(data as TrackedOrder)
      else setError((data as { error?: string } | null)?.error ?? 'We couldn’t check your order just now. Please try again.')
    } catch {
      setError('Network error. Check your connection and try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <form onSubmit={handleSubmit} className="max-w-md mx-auto mb-12 space-y-4">
        <label className="block">
          <span className={labelClass}>Order number</span>
          <input type="text" name="orderNumber" value={orderNumber} onChange={(e) => setOrderNumber(e.target.value)} placeholder="e.g. #8A1B2C3D" autoComplete="off" autoCapitalize="characters" required className={inputClass} />
        </label>
        <label className="block">
          <span className={labelClass}>Phone number</span>
          <input type="tel" name="phone" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="e.g. 024 000 0000" autoComplete="tel" required className={inputClass} />
        </label>
        <button type="submit" disabled={loading} className="w-full bg-brand-red text-white font-body text-xs uppercase tracking-widest px-6 py-3 hover:bg-brand-red/80 transition-colors rounded disabled:opacity-60">
          {loading ? 'Checking…' : 'Track'}
        </button>
      </form>

      {error && (
        <p role="alert" className="text-center py-8 px-4 border border-brand-black/10 rounded-lg bg-brand-black/5 font-body text-sm text-brand-black/70">
          {error}
        </p>
      )}

      {order && (
      <div className="border border-brand-black/10 rounded-lg p-6 sm:p-8 bg-white shadow-sm space-y-8">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-6 border-b border-brand-black/10">
          <div>
            <span className="text-xs font-body text-brand-black/40 uppercase tracking-widest">Order ID</span>
            <h2 className="font-mono text-xl font-bold text-brand-black">#{order.shortId}</h2>
          </div>
          <div className="text-left sm:text-right">
            <span className="text-xs font-body text-brand-black/40 uppercase tracking-widest">Date Placed</span>
            <p className="text-sm font-body text-brand-black">{new Date(order.createdAt).toLocaleDateString('en-GB')}</p>
          </div>
        </div>

        {/* Progress Timeline */}
        <div>
          <h3 className="font-headline text-base uppercase tracking-widest text-brand-black mb-6">Fulfillment Progress</h3>
          <div className="space-y-6 relative before:absolute before:left-3 before:top-3 before:bottom-3 before:w-0.5 before:bg-brand-black/10">
            {STATUS_STEPS.map((step, idx) => {
              const statusIndex = STATUS_STEPS.findIndex((s) => s.key === order.status)
              const isCompleted = idx <= statusIndex
              const isCurrent = idx === statusIndex

              return (
                <div key={step.key} className="relative flex items-start gap-4 pl-8">
                  <div
                    className={`absolute left-0 top-1 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold transition-colors ${
                      isCurrent
                        ? 'bg-brand-red text-white ring-4 ring-brand-red/20'
                        : isCompleted
                        ? 'bg-brand-black text-white'
                        : 'bg-gray-200 text-gray-400'
                    }`}
                  >
                    {isCompleted ? '✓' : idx + 1}
                  </div>
                  <div>
                    <p className={`font-body text-sm font-semibold uppercase tracking-wider ${isCurrent ? 'text-brand-red' : 'text-brand-black'}`}>
                      {step.label}
                    </p>
                    <p className="text-xs font-body text-brand-black/60 mt-0.5">{step.description}</p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* MoMo Payment Alert if Pending */}
        {order.status === 'pending_payment' && (
          <div className="bg-amber-50 border border-amber-300 rounded-lg p-5 text-sm font-body text-amber-900">
            <p className="font-bold uppercase tracking-wider text-amber-950 mb-1">💡 Action Required: MoMo Payment</p>
            <p>
              Please transfer <strong>{formatPrice(order.total)}</strong> to {order.payTo.method} number <strong className="font-mono">{order.payTo.number}</strong> ({order.payTo.name}) using reference <strong className="font-mono">#{order.shortId}</strong>.
            </p>
          </div>
        )}

        {/* Order Summary Details */}
        <div className="border-t border-brand-black/10 pt-6 space-y-4">
          <h3 className="font-headline text-base uppercase tracking-widest text-brand-black">Items Summary</h3>
          <div className="space-y-3 text-sm font-body">
            {order.items.map((item) => (
              <div key={item.id} className="flex justify-between">
                <span className="text-brand-black/80">
                  {item.name} ({item.size} / {item.color}) × {item.quantity}
                </span>
                <span className="font-semibold text-brand-black">{formatPrice(item.unitPrice * item.quantity)}</span>
              </div>
            ))}
          </div>
          <div className="flex justify-between font-semibold text-base pt-3 border-t border-brand-black/10">
            <span>Total Amount</span>
            <span className="text-brand-red">{formatPrice(order.total)}</span>
          </div>
        </div>
      </div>
      )}
    </>
  )
}
