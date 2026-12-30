import { prisma } from '@/lib/db'
import { PAYOUT_METHODS } from '@/lib/partners'
import { normalizePhone } from '@/lib/phone'

/** What the customer sees after proving it is their order. No name, phone, email or address. */
export type TrackedOrder = {
  shortId: string
  status: string
  total: number
  createdAt: string
  payTo: { number: string; name: string; method: string }
  items: { id: string; quantity: number; unitPrice: number; size: string; color: string; name: string }[]
}

/** Finds an order only when both the order number and the full phone number used at checkout match. */
export async function findTrackedOrder(orderNumber: string, phone: string): Promise<TrackedOrder | null> {
  const wanted = normalizePhone(phone)
  if (!wanted) return null

  // The order number shown to customers is the last 8 characters, which isn't guaranteed unique
  const candidates = await prisma.order.findMany({
    where: { id: { endsWith: orderNumber.toLowerCase() } },
    take: 20,
    select: {
      id: true,
      status: true,
      total: true,
      createdAt: true,
      customer: { select: { phone: true } },
      sellerPartner: { select: { name: true, contactPhone: true, payoutMethod: true, payoutAccountName: true, payoutAccountNumber: true } },
      items: {
        select: {
          id: true,
          quantity: true,
          unitPrice: true,
          variant: { select: { size: true, color: true, product: { select: { name: true } } } },
        },
      },
    },
  })
  const order = candidates.find((o) => o.customer && normalizePhone(o.customer.phone) === wanted)
  if (!order) return null

  // Orders from an URBANOVA stockist are paid to the stockist directly (Reference I.6)
  const seller = order.sellerPartner
  return {
    shortId: order.id.slice(-8).toUpperCase(),
    status: order.status,
    total: order.total,
    createdAt: order.createdAt.toISOString(),
    payTo: seller
      ? {
          number: seller.payoutAccountNumber ?? seller.contactPhone,
          name: seller.payoutAccountName ?? seller.name,
          method: PAYOUT_METHODS.find((m) => m.value === seller.payoutMethod)?.label ?? 'Mobile Money',
        }
      : { number: '0557786833', name: 'ISAAC OKYERE', method: 'Mobile Money' },
    items: order.items.map((i) => ({
      id: i.id,
      quantity: i.quantity,
      unitPrice: i.unitPrice,
      size: i.variant.size,
      color: i.variant.color,
      name: i.variant.product.name,
    })),
  }
}
