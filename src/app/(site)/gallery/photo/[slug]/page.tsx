import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { client, isSanityConfigured } from '@/sanity/lib/client'
import { PHOTO_BY_SLUG_QUERY, PHOTOS_QUERY } from '@/sanity/lib/queries'
import type { Photo } from '@/sanity/lib/types'
import { urlFor } from '@/sanity/lib/image'
import { PhotoDetail } from '@/components/gallery/PhotoDetail'
import { ArrowLeft } from 'lucide-react'

interface PhotoDetailPageProps {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  if (!isSanityConfigured) return []
  
  try {
    const photos = await client.fetch<Photo[]>(PHOTOS_QUERY)
    return photos.map((photo) => ({
      slug: photo.slug.current,
    }))
  } catch {
    return []
  }
}

export async function generateMetadata({ params }: PhotoDetailPageProps): Promise<Metadata> {
  if (!isSanityConfigured) return { title: 'Photo' }
  
  const { slug } = await params
  try {
    const photo = await client.fetch<Photo>(PHOTO_BY_SLUG_QUERY, { slug })
    if (!photo) return { title: 'Photo Not Found' }
    return {
      title: photo.title,
      description: photo.description || photo.alt,
      openGraph: {
        images: [urlFor(photo.image).width(1200).height(630).url()],
      },
    }
  } catch {
    return { title: 'Photo' }
  }
}

export default async function PhotoDetailPage({ params }: PhotoDetailPageProps) {
  if (!isSanityConfigured) {
    notFound()
  }

  const { slug } = await params
  let photo: Photo | null = null
  
  try {
    photo = await client.fetch<Photo>(PHOTO_BY_SLUG_QUERY, { slug })
  } catch {
    notFound()
  }

  if (!photo) {
    notFound()
  }

  return (
    <div className="page-transition pt-24 pb-16">
      {/* Header */}
      <section className="py-8 px-4">
        <div className="max-w-7xl mx-auto">
          <Link
            href={photo.gallery ? `/gallery/${photo.gallery.slug.current}` : '/gallery'}
            className="inline-flex items-center gap-2 text-foreground-muted hover:text-foreground transition-colors"
          >
            <ArrowLeft size={16} />
            <span className="text-sm uppercase tracking-widest">
              {photo.gallery ? `Back to ${photo.gallery.title}` : 'Back to Gallery'}
            </span>
          </Link>
        </div>
      </section>

      <PhotoDetail photo={photo} />
    </div>
  )
}
