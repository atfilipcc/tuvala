import { groq } from 'next-sanity'

// Site Settings
export const SITE_SETTINGS_QUERY = groq`
  *[_type == "siteSettings"][0] {
    title,
    description,
    keywords,
    photographerName,
    bio,
    profileImage,
    email,
    socialLinks,
    heroImage,
    heroTagline,
    ogImage,
    ctaTitle,
    ctaDescription,
    ctaButtonText,
    galleryTitle,
    gallerySubtitle,
    shopTitle,
    shopSubtitle,
    shopEmptyMessage,
    journalTitle,
    journalSubtitle,
    journalEmptyMessage,
    contactTitle,
    contactSubtitle,
    contactResponseTime,
    contactBookingInfo
  }
`

// Photos
export const PHOTOS_QUERY = groq`
  *[_type == "photo"] | order(order asc, takenAt desc) {
    _id,
    title,
    slug,
    image,
    alt,
    description,
    categories[]->{ _id, title, slug },
    gallery->{ _id, title, slug },
    takenAt,
    location,
    camera,
    isForSale,
    price,
    featured,
    order
  }
`

export const FEATURED_PHOTOS_QUERY = groq`
  *[_type == "photo" && featured == true] | order(order asc) [0...12] {
    _id,
    title,
    slug,
    image,
    alt,
    description,
    gallery->{ _id, title, slug },
    isForSale,
    price
  }
`

export const PHOTO_BY_SLUG_QUERY = groq`
  *[_type == "photo" && slug.current == $slug][0] {
    _id,
    title,
    slug,
    image,
    alt,
    description,
    categories[]->{ _id, title, slug },
    gallery->{ _id, title, slug },
    takenAt,
    location,
    camera,
    isForSale,
    price,
    featured
  }
`

export const PHOTOS_BY_GALLERY_QUERY = groq`
  *[_type == "photo" && gallery->slug.current == $gallerySlug] | order(order asc) {
    _id,
    title,
    slug,
    image,
    alt,
    description,
    isForSale,
    price
  }
`

// Galleries
export const GALLERIES_QUERY = groq`
  *[_type == "gallery"] | order(order asc) {
    _id,
    title,
    slug,
    description,
    coverImage,
    featured,
    order,
    "photoCount": count(*[_type == "photo" && gallery._ref == ^._id])
  }
`

export const FEATURED_GALLERIES_QUERY = groq`
  *[_type == "gallery" && featured == true] | order(order asc) {
    _id,
    title,
    slug,
    description,
    coverImage,
    "photoCount": count(*[_type == "photo" && gallery._ref == ^._id])
  }
`

export const GALLERY_BY_SLUG_QUERY = groq`
  *[_type == "gallery" && slug.current == $slug][0] {
    _id,
    title,
    slug,
    description,
    coverImage,
    featured,
    "photos": *[_type == "photo" && gallery._ref == ^._id] | order(order asc) {
      _id,
      title,
      slug,
      image,
      alt,
      description,
      isForSale,
      price
    }
  }
`

// Blog Posts
export const BLOG_POSTS_QUERY = groq`
  *[_type == "blogPost" && defined(publishedAt)] | order(publishedAt desc) {
    _id,
    title,
    slug,
    excerpt,
    featuredImage,
    publishedAt,
    categories[]->{ _id, title, slug }
  }
`

export const BLOG_POST_BY_SLUG_QUERY = groq`
  *[_type == "blogPost" && slug.current == $slug][0] {
    _id,
    title,
    slug,
    excerpt,
    featuredImage,
    content,
    publishedAt,
    categories[]->{ _id, title, slug }
  }
`

// Products
export const PRODUCTS_QUERY = groq`
  *[_type == "product" && inStock == true] | order(order asc) {
    _id,
    name,
    slug,
    description,
    image,
    productType,
    price,
    stripePriceId,
    sizes,
    featured,
    relatedPhoto->{ _id, title, slug, image }
  }
`

export const FEATURED_PRODUCTS_QUERY = groq`
  *[_type == "product" && featured == true && inStock == true] | order(order asc) [0...6] {
    _id,
    name,
    slug,
    description,
    image,
    productType,
    price,
    stripePriceId
  }
`

export const PRODUCT_BY_SLUG_QUERY = groq`
  *[_type == "product" && slug.current == $slug][0] {
    _id,
    name,
    slug,
    description,
    image,
    productType,
    price,
    stripePriceId,
    sizes,
    inStock,
    relatedPhoto->{ _id, title, slug, image }
  }
`

// Categories
export const CATEGORIES_QUERY = groq`
  *[_type == "category"] | order(title asc) {
    _id,
    title,
    slug,
    description
  }
`

