import { Metadata } from 'next'
import { client, isSanityConfigured } from '@/sanity/lib/client'
import { GALLERIES_QUERY, PHOTOS_QUERY, SITE_SETTINGS_QUERY } from '@/sanity/lib/queries'
import type { Gallery, Photo, SiteSettings } from '@/sanity/lib/types'
import { GalleryGrid } from '@/components/gallery/GalleryGrid'
import { PhotoGrid } from '@/components/gallery/PhotoGrid'

export const metadata: Metadata = {
  title: 'Gallery',
  description: 'Explore our photography collections and individual works',
}

export default async function GalleryPage() {
  let galleries: Gallery[] = []
  let photos: Photo[] = []
  let settings: SiteSettings | null = null

  if (isSanityConfigured) {
    try {
      [galleries, photos, settings] = await Promise.all([
        client.fetch<Gallery[]>(GALLERIES_QUERY),
        client.fetch<Photo[]>(PHOTOS_QUERY),
        client.fetch<SiteSettings>(SITE_SETTINGS_QUERY),
      ])
    } catch {
      // Sanity not configured or fetch failed
    }
  }

  return (
    <div className="page-transition pt-24 pb-16">
      {/* Hero */}
      <section className="py-8 px-4 text-center">
        <h1 className="font-playfair text-4xl md:text-5xl font-semibold mb-3">
          {settings?.galleryTitle || 'Gallery'}
        </h1>
        <p className="text-foreground-muted text-lg max-w-2xl mx-auto">
          {settings?.gallerySubtitle || 'A visual journey through moments captured in time'}
        </p>
      </section>

      {/* Collections */}
      {galleries && galleries.length > 0 && (
        <section className="py-8 px-4">
          <div className="max-w-7xl mx-auto">
            <h2 className="font-playfair text-2xl md:text-3xl font-semibold mb-6">
              Collections
            </h2>
            <GalleryGrid galleries={galleries} />
          </div>
        </section>
      )}

      {/* All Photos */}
      {photos && photos.length > 0 && (
        <section className="py-8 px-4 bg-background-secondary">
          <div className="max-w-7xl mx-auto">
            <h2 className="font-playfair text-2xl md:text-3xl font-semibold mb-6">
              All Photos
            </h2>
            <PhotoGrid photos={photos} />
          </div>
        </section>
      )}

      {/* Empty State */}
      {(!galleries || galleries.length === 0) && (!photos || photos.length === 0) && (
        <section className="py-16 px-4 text-center">
          <p className="text-foreground-muted text-lg">
            No photos yet. Check back soon!
          </p>
        </section>
      )}
    </div>
  )
}
