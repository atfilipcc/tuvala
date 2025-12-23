'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import { urlFor } from '@/sanity/lib/image'
import type { Product } from '@/sanity/lib/types'
import { formatPrice } from '@/lib/currency'

interface ProductGridProps {
  products: Product[]
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
    },
  },
}

const productTypeLabels: Record<string, string> = {
  print: 'Print',
  digital: 'Digital',
  session: 'Session',
  other: 'Other',
}

export function ProductGrid({ products }: ProductGridProps) {
  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
    >
      {products.map((product) => (
        <motion.div key={product._id} variants={itemVariants}>
          <Link href={`/shop/${product.slug.current}`} className="group block">
            <div className="relative aspect-square overflow-hidden rounded-sm bg-card mb-4">
              <Image
                src={urlFor(product.image).width(600).height(600).url()}
                alt={product.name}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              />
              <div className="absolute top-3 left-3">
                <span className="bg-background/90 text-foreground text-xs font-medium px-2 py-1 rounded-sm uppercase tracking-wider">
                  {productTypeLabels[product.productType] || product.productType}
                </span>
              </div>
            </div>

            <div>
              <h3 className="font-playfair text-xl font-medium text-foreground group-hover:text-accent transition-colors mb-1">
                {product.name}
              </h3>
              {product.description && (
                <p className="text-foreground-muted text-sm line-clamp-2 mb-2">
                  {product.description}
                </p>
              )}
              <p className="text-accent font-medium">
                {formatPrice(product.price)}
              </p>
            </div>
          </Link>
        </motion.div>
      ))}
    </motion.div>
  )
}
