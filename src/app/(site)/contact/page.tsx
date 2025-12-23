import { Metadata } from 'next'
import { client, isSanityConfigured } from '@/sanity/lib/client'
import { SITE_SETTINGS_QUERY } from '@/sanity/lib/queries'
import type { SiteSettings } from '@/sanity/lib/types'
import { ContactForm } from '@/components/contact/ContactForm'
import { ContactInfo } from '@/components/contact/ContactInfo'

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Get in touch for inquiries, bookings, or collaborations',
}

export default async function ContactPage() {
  let settings: SiteSettings | null = null

  if (isSanityConfigured) {
    try {
      settings = await client.fetch<SiteSettings>(SITE_SETTINGS_QUERY)
    } catch {
      // Sanity not configured or fetch failed
    }
  }

  return (
    <div className="page-transition pt-24 pb-16">
      {/* Hero */}
      <section className="py-16 px-4 text-center">
        <h1 className="font-playfair text-4xl md:text-5xl font-semibold mb-4">
          {settings?.contactTitle || 'Get in Touch'}
        </h1>
        <p className="text-foreground-muted text-lg max-w-2xl mx-auto">
          {settings?.contactSubtitle || "Have a project in mind, want to purchase prints, or just say hello? I'd love to hear from you."}
        </p>
      </section>

      {/* Contact Content */}
      <section className="px-4 pb-16">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Contact Info */}
            <div className="lg:col-span-1">
              <ContactInfo settings={settings} />
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
