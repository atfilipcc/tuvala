'use client'

import { motion } from 'framer-motion'
import { Mail, Instagram, Twitter, Facebook, Linkedin, Youtube } from 'lucide-react'
import type { SiteSettings } from '@/sanity/lib/types'

interface ContactInfoProps {
  settings: SiteSettings | null
}

const socialIcons: Record<string, React.ElementType> = {
  instagram: Instagram,
  twitter: Twitter,
  facebook: Facebook,
  linkedin: Linkedin,
  youtube: Youtube,
}

export function ContactInfo({ settings }: ContactInfoProps) {
  const socialLinks = settings?.socialLinks
    ? Object.entries(settings.socialLinks).filter(([, url]) => url)
    : []

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6 }}
      className="space-y-8"
    >
      {/* Email */}
      {settings?.email && (
        <div>
          <h3 className="font-playfair text-xl font-medium text-foreground mb-3">
            Email
          </h3>
          <a
            href={`mailto:${settings.email}`}
            className="flex items-center gap-3 text-foreground-muted hover:text-accent transition-colors"
          >
            <Mail size={18} />
            <span>{settings.email}</span>
          </a>
        </div>
      )}

      {/* Social Links */}
      {socialLinks.length > 0 && (
        <div>
          <h3 className="font-playfair text-xl font-medium text-foreground mb-3">
            Follow Along
          </h3>
          <div className="flex flex-wrap gap-4">
            {socialLinks.map(([platform, url]) => {
              const Icon = socialIcons[platform]
              if (!Icon || !url) return null
              return (
                <a
                  key={platform}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-foreground-muted hover:text-accent transition-colors"
                  aria-label={platform}
                >
                  <Icon size={20} />
                  <span className="capitalize">{platform}</span>
                </a>
              )
            })}
          </div>
        </div>
      )}

      {/* Response Time */}
      <div>
        <h3 className="font-playfair text-xl font-medium text-foreground mb-3">
          Response Time
        </h3>
        <p className="text-foreground-muted">
          {settings?.contactResponseTime || 'I typically respond within 24-48 hours. For urgent inquiries, please mention it in the subject line.'}
        </p>
      </div>

      {/* Booking Info */}
      <div className="bg-card p-6 rounded-sm border border-border">
        <h3 className="font-playfair text-lg font-medium text-foreground mb-2">
          Looking to Book?
        </h3>
        <p className="text-foreground-muted text-sm">
          {settings?.contactBookingInfo || "For photography sessions, please include your preferred dates, location, and the type of shoot you're interested in."}
        </p>
      </div>
    </motion.div>
  )
}

