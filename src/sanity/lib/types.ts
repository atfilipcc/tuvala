import type { PortableTextBlock } from '@portabletext/types'

export interface SanityImage {
  _type: 'image'
  asset: {
    _ref: string
    _type: 'reference'
  }
  hotspot?: {
    x: number
    y: number
    height: number
    width: number
  }
}

export interface Category {
  _id: string
  title: string
  slug: { current: string }
  description?: string
}

export interface Photo {
  _id: string
  title: string
  slug: { current: string }
  image: SanityImage
  alt: string
  description?: string
  categories?: Category[]
  gallery?: {
    _id: string
    title: string
    slug: { current: string }
  }
  takenAt?: string
  location?: string
  camera?: string
  isForSale?: boolean
  price?: number
  featured?: boolean
  order?: number
}

export interface Gallery {
  _id: string
  title: string
  slug: { current: string }
  description?: string
  coverImage: SanityImage
  featured?: boolean
  order?: number
  photoCount?: number
  photos?: Photo[]
}

export interface BlogPost {
  _id: string
  title: string
  slug: { current: string }
  excerpt?: string
  featuredImage?: SanityImage
  content?: PortableTextBlock[]
  publishedAt?: string
  categories?: Category[]
}

export interface ProductSize {
  size: string
  priceModifier: number
}

export interface Product {
  _id: string
  name: string
  slug: { current: string }
  description?: string
  image: SanityImage
  productType: 'print' | 'digital' | 'session' | 'other'
  price: number
  stripePriceId?: string
  sizes?: ProductSize[]
  inStock?: boolean
  featured?: boolean
  relatedPhoto?: Photo
  order?: number
}

export interface SocialLinks {
  instagram?: string
  twitter?: string
  facebook?: string
  pinterest?: string
  linkedin?: string
  youtube?: string
  tiktok?: string
}

export interface SiteSettings {
  title: string
  description?: string
  keywords?: string[]
  photographerName: string
  bio?: PortableTextBlock[]
  profileImage?: SanityImage
  email?: string
  socialLinks?: SocialLinks
  heroImage?: SanityImage
  heroTagline?: string
  ogImage?: SanityImage
  ctaTitle?: string
  ctaDescription?: string
  ctaButtonText?: string
  // Featured Photos Section
  featuredPhotosTitle?: string
  featuredPhotosSubtitle?: string
  // Gallery Page
  galleryTitle?: string
  gallerySubtitle?: string
  // Shop Page
  shopTitle?: string
  shopSubtitle?: string
  shopEmptyMessage?: string
  // Journal Page
  journalTitle?: string
  journalSubtitle?: string
  journalEmptyMessage?: string
  // Contact Page
  contactTitle?: string
  contactSubtitle?: string
  contactResponseTime?: string
  contactBookingInfo?: string
}
