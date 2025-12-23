'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import { urlForThumb } from '@/sanity/lib/image'
import type { Gallery } from '@/sanity/lib/types'
import { ArrowRight } from 'lucide-react'

interface FeaturedGalleriesProps {
  galleries: Gallery[]
}

export function FeaturedGalleries({ galleries }: FeaturedGalleriesProps) {
  return (
    <section className="py-24 px-4 bg-background-secondary">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-playfair text-3xl md:text-4xl font-semibold mb-4">
            Collections
          </h2>
          <p className="text-foreground-muted max-w-2xl mx-auto">
            Explore curated collections of themed photography
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {galleries.map((gallery, index) => (
            <motion.div
              key={gallery._id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Link href={`/gallery/${gallery.slug.current}`} className="group block">
                <div className="relative aspect-[3/4] overflow-hidden rounded-sm bg-card mb-4">
                  <Image
                    src={urlForThumb(gallery.coverImage).width(800).height(1067).url()}
                    alt={gallery.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
                  <div className="absolute bottom-6 left-6 right-6">
                    <h3 className="font-playfair text-2xl font-medium text-foreground mb-2">
                      {gallery.title}
                    </h3>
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
        </div>
      </div>
    </section>
  )
}

