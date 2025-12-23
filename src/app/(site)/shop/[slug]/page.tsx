import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { client, isSanityConfigured } from '@/sanity/lib/client'
import { PRODUCT_BY_SLUG_QUERY, PRODUCTS_QUERY } from '@/sanity/lib/queries'
import type { Product } from '@/sanity/lib/types'
import { urlFor } from '@/sanity/lib/image'
import { ProductDetail } from '@/components/shop/ProductDetail'
import { ArrowLeft } from 'lucide-react'

interface ProductPageProps {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  if (!isSanityConfigured) return []
  
  try {
    const products = await client.fetch<Product[]>(PRODUCTS_QUERY)
    return products.map((product) => ({
      slug: product.slug.current,
    }))
  } catch {
    return []
  }
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  if (!isSanityConfigured) return { title: 'Product' }
  
  const { slug } = await params
  try {
    const product = await client.fetch<Product>(PRODUCT_BY_SLUG_QUERY, { slug })
    if (!product) return { title: 'Product Not Found' }
    return {
      title: product.name,
      description: product.description || `Shop ${product.name}`,
      openGraph: {
        images: [urlFor(product.image).width(1200).height(630).url()],
      },
    }
  } catch {
    return { title: 'Product' }
  }
}

export default async function ProductPage({ params }: ProductPageProps) {
  if (!isSanityConfigured) {
    notFound()
  }

  const { slug } = await params
  let product: Product | null = null
  
  try {
    product = await client.fetch<Product>(PRODUCT_BY_SLUG_QUERY, { slug })
  } catch {
    notFound()
  }

  if (!product) {
    notFound()
  }

  return (
    <div className="page-transition pt-24 pb-16">
      {/* Header */}
      <section className="py-8 px-4">
        <div className="max-w-7xl mx-auto">
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 text-foreground-muted hover:text-foreground transition-colors"
          >
            <ArrowLeft size={16} />
            <span className="text-sm uppercase tracking-widest">Back to Shop</span>
          </Link>
        </div>
      </section>

      <ProductDetail product={product} />
    </div>
  )
}
