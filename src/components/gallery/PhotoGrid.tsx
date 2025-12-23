'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import { urlForThumb } from '@/sanity/lib/image'
import type { Photo } from '@/sanity/lib/types'
import { formatPrice } from '@/lib/currency'

interface PhotoGridProps {
  photos: Photo[]
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.5,
    },
  },
}

export function PhotoGrid({ photos }: PhotoGridProps) {
  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4"
    >
      {photos.map((photo) => (
        <motion.div 
          key={photo._id} 
          variants={itemVariants}
          className="group"
        >
          <Link href={`/gallery/photo/${photo.slug.current}`}>
            <div className="relative aspect-square overflow-hidden rounded-sm bg-card">
              <Image
                src={urlForThumb(photo.image).width(800).height(800).url()}
                alt={photo.alt}
                fill
                className="object-cover transition-all duration-500 group-hover:scale-105"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 25vw"
              />
              <div className="absolute inset-0 bg-background/0 group-hover:bg-background/50 transition-colors duration-300" />
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <span className="text-foreground font-playfair text-lg">
                  View
                </span>
              </div>
              
              {/* Price badge for purchasable photos */}
              {photo.isForSale && photo.price && (
                <div className="absolute top-3 right-3 bg-accent text-background text-xs font-medium px-2 py-1 rounded-sm">
                  {formatPrice(photo.price)}
                </div>
              )}
            </div>
            <div className="mt-3">
              <h3 className="font-medium text-foreground truncate">
                {photo.title}
              </h3>
              {photo.location && (
                <p className="text-foreground-muted text-sm">
                  {photo.location}
                </p>
              )}
            </div>
          </Link>
        </motion.div>
      ))}
    </motion.div>
  )
}

