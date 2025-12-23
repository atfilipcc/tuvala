import imageUrlBuilder from '@sanity/image-url'
import { client } from './client'
import type { SanityImage } from './types'

const builder = imageUrlBuilder(client)

export function urlFor(source: SanityImage) {
  return builder.image(source).auto('format').fit('max')
}

// High quality version for detail pages and hero images
export function urlForHQ(source: SanityImage) {
  return builder.image(source).auto('format').fit('max').quality(95)
}

// Standard quality for grids and thumbnails
export function urlForThumb(source: SanityImage) {
  return builder.image(source).auto('format').fit('crop').quality(85)
}
