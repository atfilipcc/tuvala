import type { SiteSettings } from '@/sanity/lib/types'
import { urlFor } from '@/sanity/lib/image'

interface StructuredDataProps {
  settings?: SiteSettings | null
}

export function StructuredData({ settings }: StructuredDataProps) {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'

  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: settings?.title || settings?.photographerName || '[Site Title - Set in Studio]',
    description: settings?.description || 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
    url: siteUrl,
    image: settings?.ogImage ? urlFor(settings.ogImage).width(1200).height(630).url() : undefined,
    priceRange: 'NOK',
    ...(settings?.email && { email: settings.email }),
    sameAs: settings?.socialLinks ? [
      settings.socialLinks.instagram,
      settings.socialLinks.twitter,
      settings.socialLinks.facebook,
      settings.socialLinks.linkedin,
      settings.socialLinks.youtube,
      settings.socialLinks.tiktok,
    ].filter(Boolean) : [],
    founder: {
      '@type': 'Person',
      name: settings?.photographerName || '[Photographer Name]',
    },
    serviceType: 'Photography',
    areaServed: {
      '@type': 'Country',
      name: 'Worldwide',
    },
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
    />
  )
}
