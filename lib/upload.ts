import { mkdir, writeFile } from 'fs/promises'
import path from 'path'

// Max file size for the base64 fallback (no Blob configured). Keep well under Vercel's 4.5MB
// body limit — base64 inflates by ~33% and the product-save payload adds more on top.
const BASE64_SIZE_LIMIT = 2 * 1024 * 1024 // 2 MB

// Stores an uploaded file and returns a URL for it. Used by the admin and partner upload routes.
// 1. Vercel Blob when BLOB_READ_WRITE_TOKEN is set (production)
// 2. public/uploads/ on the local filesystem (dev)
// 3. base64 data: URL as a last resort (serverless without Blob — slow, see warning)
export async function storeUpload(file: File, folder: string): Promise<{ url: string; warning?: string }> {
  if (process.env.BLOB_READ_WRITE_TOKEN) {
    try {
      const { put } = await import('@vercel/blob')
      const blob = await put(`${folder}/${Date.now()}-${file.name}`, file, {
        access: 'public',
        // Cache for 1 year on Vercel's CDN — images are immutable (content-addressed names)
        cacheControlMaxAge: 31536000,
      })
      return { url: blob.url }
    } catch (blobErr) {
      console.error('Vercel Blob upload failed:', blobErr)
    }
  }

  const buffer = Buffer.from(await file.arrayBuffer())

  try {
    const uploadDir = path.join(process.cwd(), 'public', 'uploads')
    await mkdir(uploadDir, { recursive: true })
    const safeName = file.name.replace(/[^a-zA-Z0-9.-]/g, '_')
    const fileName = `${Date.now()}-${safeName}`
    await writeFile(path.join(uploadDir, fileName), buffer)
    return { url: `/uploads/${fileName}` }
  } catch (fsErr) {
    console.warn('Filesystem write unavailable (serverless environment), generating Data URL fallback:', fsErr)
  }

  // No Blob token and no filesystem — only option left is a base64 data URL.
  // Reject files that are too large: base64 adds ~33% and Vercel's body limit is 4.5 MB.
  // Without this guard the product-save request silently fails with a 413.
  if (file.size > BASE64_SIZE_LIMIT) {
    throw new Error(
      `Image is too large (${(file.size / 1024 / 1024).toFixed(1)} MB). ` +
        'Without Vercel Blob configured, images must be under 2 MB. ' +
        'Ask your admin to add BLOB_READ_WRITE_TOKEN in Vercel project settings to remove this limit.',
    )
  }

  // WARNING: data: URLs are stored in the database and bypass Next.js image optimisation.
  // Images will load slowly. Set BLOB_READ_WRITE_TOKEN in Vercel env vars to fix this.
  console.error(
    '[upload] BLOB_READ_WRITE_TOKEN not set — falling back to base64 data URL. ' +
      'Images will be slow. Add BLOB_READ_WRITE_TOKEN in Vercel project settings.',
  )
  const mimeType = file.type || 'image/jpeg'
  return {
    url: `data:${mimeType};base64,${buffer.toString('base64')}`,
    warning: 'Image stored as data URL. Set BLOB_READ_WRITE_TOKEN for fast CDN delivery.',
  }
}
