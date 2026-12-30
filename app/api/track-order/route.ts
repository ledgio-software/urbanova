import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { getIp, rateLimit } from '@/lib/rate-limit'
import { findTrackedOrder } from '@/lib/track-order'

const TrackSchema = z.object({
  orderNumber: z
    .string()
    .trim()
    .transform((v) => v.replace(/^#/, ''))
    .pipe(z.string().regex(/^[a-z0-9]{8,40}$/i)),
  phone: z.string().trim().min(9).max(25),
})

// POST, so the phone number never ends up in a web address, browser history or server log.
export async function POST(req: NextRequest) {
  if (!rateLimit(`track-order:${getIp(req)}`, 10, 5 * 60_000)) {
    return NextResponse.json({ error: 'Too many tries. Please wait a few minutes and try again.' }, { status: 429 })
  }

  const parsed = TrackSchema.safeParse(await req.json().catch(() => null))
  if (!parsed.success) {
    return NextResponse.json({ error: 'Enter your 8-character order number and the full phone number you used at checkout.' }, { status: 422 })
  }

  try {
    const order = await findTrackedOrder(parsed.data.orderNumber, parsed.data.phone)
    // Same answer whether the order doesn't exist or the phone is wrong, so orders can't be guessed one half at a time
    if (!order) {
      return NextResponse.json({ error: 'No order matches that order number and phone number. Please check both and try again.' }, { status: 404 })
    }
    return NextResponse.json(order, { headers: { 'Cache-Control': 'no-store' } })
  } catch (err) {
    console.error('Tracking an order failed:', err)
    return NextResponse.json({ error: 'We couldn’t check your order just now. Please try again.' }, { status: 500 })
  }
}
