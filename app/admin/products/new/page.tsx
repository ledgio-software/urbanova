import { ProductForm } from '@/components/admin/ProductForm'
import { adminLoadError } from '@/lib/api-errors'
import { prisma } from '@/lib/db'

export const dynamic = 'force-dynamic'

export default async function NewProductPage() {
  let categories: { id: string; name: string }[] = []
  let loadError: string | null = null
  try {
    categories = await prisma.category.findMany({ where: { kind: 'store' }, select: { id: true, name: true }, orderBy: { name: 'asc' } })
    if (categories.length === 0) loadError = 'There are no Shop categories in the database yet, so a product can’t be saved.'
  } catch (err) {
    loadError = adminLoadError(err, 'Loading categories')
  }

  return (
    <div className="max-w-2xl">
      <h1 className="font-headline text-2xl uppercase tracking-widest text-brand-black mb-8">New Product</h1>
      {loadError ? (
        <p className="font-body text-sm text-brand-red" role="alert">{loadError}</p>
      ) : (
        <ProductForm categories={categories} />
      )}
    </div>
  )
}
