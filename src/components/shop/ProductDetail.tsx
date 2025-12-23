'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import Image from 'next/image'
import { urlFor } from '@/sanity/lib/image'
import type { Product } from '@/sanity/lib/types'
import { loadStripe } from '@stripe/stripe-js'
import { ShoppingBag, Check, Loader2 } from 'lucide-react'
import { formatPrice, formatPriceModifier } from '@/lib/currency'

interface ProductDetailProps {
  product: Product
}

const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!)

const productTypeLabels: Record<string, string> = {
  print: 'Print',
  digital: 'Digital Download',
  session: 'Photography Session',
  other: 'Product',
}

export function ProductDetail({ product }: ProductDetailProps) {
  const [loading, setLoading] = useState(false)
  const [selectedSize, setSelectedSize] = useState<string | null>(
    product.sizes?.[0]?.size || null
  )

  const calculatePrice = () => {
    if (!selectedSize || !product.sizes) return product.price
    const sizeOption = product.sizes.find((s) => s.size === selectedSize)
    return product.price + (sizeOption?.priceModifier || 0)
  }

  const handleCheckout = async () => {
    setLoading(true)
    try {
      const response = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          productId: product._id,
          productName: selectedSize 
            ? `${product.name} (${selectedSize})` 
            : product.name,
          priceInCents: calculatePrice(),
          imageUrl: urlFor(product.image).width(800).url(),
        }),
      })

      const { url, error } = await response.json()

      if (error) {
        console.error('Checkout error:', error)
        return
      }

      // Redirect to Stripe Checkout
      if (url) {
        window.location.href = url
      }
    } catch (error) {
      console.error('Checkout error:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="px-4 pb-16">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="relative aspect-square overflow-hidden rounded-sm bg-card">
              <Image
                src={urlFor(product.image).width(800).height(800).url()}
                alt={product.name}
                fill
                priority
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </motion.div>

          {/* Details */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-col"
          >
            <span className="text-accent text-sm uppercase tracking-widest mb-2">
              {productTypeLabels[product.productType] || product.productType}
            </span>

            <h1 className="font-playfair text-3xl md:text-4xl font-semibold mb-4">
              {product.name}
            </h1>

            {product.description && (
              <p className="text-foreground-muted text-lg leading-relaxed mb-6">
                {product.description}
              </p>
            )}

            {/* Size Selection */}
            {product.sizes && product.sizes.length > 0 && (
              <div className="mb-6">
                <label className="block text-foreground-muted text-sm mb-3">
                  Select Size
                </label>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map((size) => (
                    <button
                      key={size.size}
                      onClick={() => setSelectedSize(size.size)}
                      className={`px-4 py-2 border rounded-sm transition-colors ${
                        selectedSize === size.size
                          ? 'border-accent bg-accent/10 text-accent'
                          : 'border-border text-foreground-muted hover:border-accent/50'
                      }`}
                    >
                      {size.size}
                      {size.priceModifier > 0 && (
                        <span className="text-sm ml-1">
                          ({formatPriceModifier(size.priceModifier)})
                        </span>
                      )}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Price */}
            <div className="flex items-baseline gap-2 mb-8">
              <span className="font-playfair text-3xl text-accent">
                {formatPrice(calculatePrice())}
              </span>
            </div>

            {/* Features */}
            <div className="space-y-3 mb-8">
              {product.productType === 'print' && (
                <>
                  <div className="flex items-center gap-3 text-foreground-muted">
                    <Check size={18} className="text-success" />
                    <span>Premium archival paper</span>
                  </div>
                  <div className="flex items-center gap-3 text-foreground-muted">
                    <Check size={18} className="text-success" />
                    <span>Ready to frame</span>
                  </div>
                  <div className="flex items-center gap-3 text-foreground-muted">
                    <Check size={18} className="text-success" />
                    <span>Free shipping on orders over 1000 kr</span>
                  </div>
                </>
              )}
              {product.productType === 'digital' && (
                <>
                  <div className="flex items-center gap-3 text-foreground-muted">
                    <Check size={18} className="text-success" />
                    <span>High resolution download</span>
                  </div>
                  <div className="flex items-center gap-3 text-foreground-muted">
                    <Check size={18} className="text-success" />
                    <span>Instant delivery</span>
                  </div>
                </>
              )}
              {product.productType === 'session' && (
                <>
                  <div className="flex items-center gap-3 text-foreground-muted">
                    <Check size={18} className="text-success" />
                    <span>Professional photography session</span>
                  </div>
                  <div className="flex items-center gap-3 text-foreground-muted">
                    <Check size={18} className="text-success" />
                    <span>Edited digital images included</span>
                  </div>
                </>
              )}
            </div>

            {/* Buy Button */}
            <button
              onClick={handleCheckout}
              disabled={loading || !product.inStock}
              className="flex items-center justify-center gap-2 w-full bg-accent hover:bg-accent-hover disabled:bg-foreground-muted disabled:cursor-not-allowed text-background font-medium py-4 rounded-sm transition-colors duration-200 uppercase tracking-widest text-sm"
            >
              {loading ? (
                <Loader2 size={18} className="animate-spin" />
              ) : (
                <ShoppingBag size={18} />
              )}
              {product.inStock ? 'Buy Now' : 'Out of Stock'}
            </button>

            {/* Secure Checkout Note */}
            <p className="text-center text-foreground-muted text-sm mt-4">
              Secure checkout powered by Stripe
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
