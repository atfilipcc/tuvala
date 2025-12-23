import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { client, isSanityConfigured } from '@/sanity/lib/client'
import { GALLERY_BY_SLUG_QUERY, GALLERIES_QUERY } from '@/sanity/lib/queries'
import type { Gallery } from '@/sanity/lib/types'
import { PhotoGrid } from '@/components/gallery/PhotoGrid'
import { ArrowLeft } from 'lucide-react'

interface GalleryDetailPageProps {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  if (!isSanityConfigured) return []
  
  try {
    const galleries = await client.fetch<Gallery[]>(GALLERIES_QUERY)
    return galleries.map((gallery) => ({
      slug: gallery.slug.current,
    }))
  } catch {
    return []
  }
}

export async function generateMetadata({ params }: GalleryDetailPageProps): Promise<Metadata> {
  if (!isSanityConfigured) return { title: 'Gallery' }
  
  const { slug } = await params
  try {
    const gallery = await client.fetch<Gallery>(GALLERY_BY_SLUG_QUERY, { slug })
    if (!gallery) return { title: 'Gallery Not Found' }
    return {
      title: gallery.title,
      description: gallery.description || `View the ${gallery.title} photo collection`,
    }
  } catch {
    return { title: 'Gallery' }
  }
}

export default async function GalleryDetailPage({ params }: GalleryDetailPageProps) {
  if (!isSanityConfigured) {
    notFound()
  }

  const { slug } = await params
  let gallery: Gallery | null = null
  
  try {
    gallery = await client.fetch<Gallery>(GALLERY_BY_SLUG_QUERY, { slug })
  } catch {
    notFound()
  }

  if (!gallery) {
    notFound()
  }

  return (
    <div className="page-transition pt-24 pb-16">
      {/* Header */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <Link
            href="/gallery"
            className="inline-flex items-center gap-2 text-foreground-muted hover:text-foreground transition-colors mb-8"
          >
            <ArrowLeft size={16} />
            <span className="text-sm uppercase tracking-widest">Back to Gallery</span>
          </Link>

          <h1 className="font-playfair text-4xl md:text-5xl font-semibold mb-4">
            {gallery.title}
          </h1>
          
          {gallery.description && (
            <p className="text-foreground-muted text-lg max-w-3xl">
              {gallery.description}
            </p>
          )}
          
          <p className="text-foreground-muted text-sm mt-4">
            {gallery.photos?.length || 0} photos
          </p>
        </div>
      </section>

      {/* Photos */}
      {gallery.photos && gallery.photos.length > 0 ? (
        <section className="px-4 pb-16">
          <div className="max-w-7xl mx-auto">
            <PhotoGrid photos={gallery.photos} />
          </div>
        </section>
      ) : (
        <section className="py-24 px-4 text-center">
          <p className="text-foreground-muted text-lg">
            No photos in this collection yet.
          </p>
        </section>
      )}
    </div>
  )
}
