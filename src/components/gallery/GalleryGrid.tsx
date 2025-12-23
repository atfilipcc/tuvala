'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import { urlForThumb } from '@/sanity/lib/image'
import type { Gallery } from '@/sanity/lib/types'
import { ArrowRight } from 'lucide-react'

interface GalleryGridProps {
  galleries: Gallery[]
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
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
    },
  },
}

export function GalleryGrid({ galleries }: GalleryGridProps) {
  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
    >
      {galleries.map((gallery) => (
        <motion.div key={gallery._id} variants={itemVariants}>
          <Link href={`/gallery/${gallery.slug.current}`} className="group block">
            <div className="relative aspect-[4/5] overflow-hidden rounded-sm bg-card">
              <Image
                src={urlForThumb(gallery.coverImage).width(800).height(1000).url()}
                alt={gallery.title}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-background/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <h3 className="font-playfair text-2xl font-medium text-foreground mb-2">
                  {gallery.title}
                </h3>
                {gallery.description && (
                  <p className="text-foreground-muted text-sm line-clamp-2 mb-3">
                    {gallery.description}
                  </p>
                )}
                <p className="text-foreground-muted text-sm flex items-center gap-2">
                  {gallery.photoCount} photos
                  <ArrowRight 
                    size={16} 
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  />
                </p>
              </div>
            </div>
          </Link>
        </motion.div>
      ))}
    </motion.div>
  )
}

