import { MetadataRoute } from 'next'
import { client, isSanityConfigured } from '@/sanity/lib/client'
import { GALLERIES_QUERY, PHOTOS_QUERY, BLOG_POSTS_QUERY, PRODUCTS_QUERY } from '@/sanity/lib/queries'
import type { Gallery, Photo, BlogPost, Product } from '@/sanity/lib/types'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'

  // Static pages
  const staticPages: MetadataRoute.Sitemap = [
    {
      url: siteUrl,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 1,
    },
    {
      url: `${siteUrl}/gallery`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${siteUrl}/blog`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: `${siteUrl}/shop`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: `${siteUrl}/contact`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.7,
    },
  ]

  if (!isSanityConfigured) {
    return staticPages
  }

  try {
    // Fetch all content
    const [galleries, photos, posts, products] = await Promise.all([
      client.fetch<Gallery[]>(GALLERIES_QUERY),
      client.fetch<Photo[]>(PHOTOS_QUERY),
      client.fetch<BlogPost[]>(BLOG_POSTS_QUERY),
      client.fetch<Product[]>(PRODUCTS_QUERY),
    ])

    // Gallery pages
    const galleryPages: MetadataRoute.Sitemap = (galleries || []).map((gallery) => ({
      url: `${siteUrl}/gallery/${gallery.slug.current}`,
      lastModified: new Date(),
      changeFrequency: 'weekly' as const,
      priority: 0.8,
    }))

    // Photo pages
    const photoPages: MetadataRoute.Sitemap = (photos || []).map((photo) => ({
      url: `${siteUrl}/gallery/photo/${photo.slug.current}`,
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: 0.6,
    }))

    // Blog posts
    const blogPages: MetadataRoute.Sitemap = (posts || []).map((post) => ({
      url: `${siteUrl}/blog/${post.slug.current}`,
      lastModified: post.publishedAt ? new Date(post.publishedAt) : new Date(),
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    }))

    // Product pages
    const productPages: MetadataRoute.Sitemap = (products || []).map((product) => ({
      url: `${siteUrl}/shop/${product.slug.current}`,
      lastModified: new Date(),
      changeFrequency: 'weekly' as const,
      priority: 0.7,
    }))

    return [
      ...staticPages,
      ...galleryPages,
      ...photoPages,
      ...blogPages,
      ...productPages,
    ]
  } catch {
    return staticPages
  }
}
