import { Metadata } from 'next'
import { client, isSanityConfigured } from '@/sanity/lib/client'
import { PRODUCTS_QUERY, SITE_SETTINGS_QUERY } from '@/sanity/lib/queries'
import type { Product, SiteSettings } from '@/sanity/lib/types'
import { ProductGrid } from '@/components/shop/ProductGrid'

export const metadata: Metadata = {
  title: 'Shop',
  description: 'Purchase prints, digital downloads, and photography services',
}

export default async function ShopPage() {
  let products: Product[] = []
  let settings: SiteSettings | null = null

  if (isSanityConfigured) {
    try {
      [products, settings] = await Promise.all([
        client.fetch<Product[]>(PRODUCTS_QUERY),
        client.fetch<SiteSettings>(SITE_SETTINGS_QUERY),
      ])
    } catch {
      // Sanity not configured or fetch failed
    }
  }

  return (
    <div className="page-transition pt-24 pb-16">
      {/* Hero */}
      <section className="py-16 px-4 text-center">
        <h1 className="font-playfair text-4xl md:text-5xl font-semibold mb-4">
          {settings?.shopTitle || 'Shop'}
        </h1>
        <p className="text-foreground-muted text-lg max-w-2xl mx-auto">
          {settings?.shopSubtitle || 'Bring beautiful photography into your space with prints, digital downloads, and more'}
        </p>
      </section>

      {/* Products */}
      {products && products.length > 0 ? (
        <section className="px-4 pb-16">
          <div className="max-w-7xl mx-auto">
            <ProductGrid products={products} />
          </div>
        </section>
      ) : (
        <section className="py-24 px-4 text-center">
          <p className="text-foreground-muted text-lg mb-6">
            {settings?.shopEmptyMessage || 'Shop coming soon! Check back for prints and services.'}
          </p>
        </section>
      )}
    </div>
  )
}
