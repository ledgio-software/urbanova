/** WhatsApp click-to-chat link for a Ghana phone number (wa.me needs digits only, with country code). */
export function whatsappUrlFor(phone: string | null | undefined): string | undefined {
  let digits = (phone ?? '').replace(/\D/g, '')
  if (!digits) return undefined
  if (digits.startsWith('0')) digits = `233${digits.slice(1)}` // local Ghana format, e.g. 055…
  return `https://wa.me/${digits}`
}

/** Same phone written differently (055…, +233 55…, 00233…) → the same digits. Empty if too short to be a full number. */
export function normalizePhone(phone: string): string {
  const digits = phone
    .replace(/\D/g, '')
    .replace(/^00/, '')
    .replace(/^233(?=\d{9,10}$)/, '')
    .replace(/^0/, '')
  return digits.length >= 9 ? digits : ''
}
