import Link from 'next/link'
import { Instagram, Twitter, Facebook, Linkedin, Youtube, Mail, Music2 } from 'lucide-react'
import type { SiteSettings, SocialLinks } from '@/sanity/lib/types'

const footerLinks = [
  { href: '/gallery', label: 'Gallery' },
  { href: '/blog', label: 'Journal' },
  { href: '/shop', label: 'Shop' },
  { href: '/contact', label: 'Contact' },
]

interface FooterProps {
  settings?: SiteSettings | null
}

function getSocialLinks(socialLinks?: SocialLinks) {
  const links = []
  
  if (socialLinks?.instagram) {
    links.push({ icon: Instagram, href: socialLinks.instagram, label: 'Instagram' })
  }
  if (socialLinks?.twitter) {
    links.push({ icon: Twitter, href: socialLinks.twitter, label: 'Twitter' })
  }
  if (socialLinks?.facebook) {
    links.push({ icon: Facebook, href: socialLinks.facebook, label: 'Facebook' })
  }
  if (socialLinks?.linkedin) {
    links.push({ icon: Linkedin, href: socialLinks.linkedin, label: 'LinkedIn' })
  }
  if (socialLinks?.youtube) {
    links.push({ icon: Youtube, href: socialLinks.youtube, label: 'YouTube' })
  }
  if (socialLinks?.tiktok) {
    links.push({ icon: Music2, href: socialLinks.tiktok, label: 'TikTok' })
  }
  
  // Always add email/contact
  links.push({ icon: Mail, href: '/contact', label: 'Contact' })
  
  return links
}

export function Footer({ settings }: FooterProps) {
  const displayName = settings?.photographerName?.split(' ')[0] || settings?.title?.split(' ')[0] || '[Name]'
  const fullName = settings?.photographerName || '[Your Full Name - Set in Studio]'
  const socialLinks = getSocialLinks(settings?.socialLinks)

  return (
    <footer className="bg-background-secondary border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div>
            <Link 
              href="/" 
              className="font-playfair text-2xl font-semibold tracking-wide text-foreground hover:text-accent transition-colors"
            >
              {displayName}
            </Link>
            <p className="mt-4 text-foreground-muted text-sm leading-relaxed">
              {settings?.heroTagline || '[Your tagline - Lorem ipsum dolor sit amet consectetur]'}
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="font-playfair text-lg font-medium text-foreground mb-4">
              Explore
            </h3>
            <ul className="space-y-2">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-foreground-muted hover:text-accent text-sm transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Social */}
          <div>
            <h3 className="font-playfair text-lg font-medium text-foreground mb-4">
              Connect
            </h3>
            <div className="flex space-x-4">
              {socialLinks.map((social) => (
                <Link
                  key={social.label}
                  href={social.href}
                  className="text-foreground-muted hover:text-accent transition-colors"
                  aria-label={social.label}
                  target={social.href.startsWith('http') ? '_blank' : undefined}
                  rel={social.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                >
                  <social.icon size={20} />
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-12 pt-8 border-t border-border">
          <p className="text-center text-foreground-muted text-sm">
            © {new Date().getFullYear()} {fullName}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
