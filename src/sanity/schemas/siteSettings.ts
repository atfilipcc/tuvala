import { defineField, defineType } from 'sanity'

export const siteSettings = defineType({
  name: 'siteSettings',
  title: 'Site Settings',
  type: 'document',
  groups: [
    { name: 'general', title: 'General', default: true },
    { name: 'seo', title: 'SEO & Meta' },
    { name: 'hero', title: 'Homepage Hero' },
    { name: 'featuredPhotos', title: 'Featured Photos Section' },
    { name: 'cta', title: 'Call to Action' },
    { name: 'social', title: 'Social Media' },
    { name: 'about', title: 'About Section' },
    { name: 'gallery', title: 'Gallery Page' },
    { name: 'shop', title: 'Shop Page' },
    { name: 'journal', title: 'Journal Page' },
    { name: 'contact', title: 'Contact Page' },
  ],
  fields: [
    // General
    defineField({
      name: 'title',
      title: 'Site Title',
      type: 'string',
      description: 'The main title of your website (e.g., "Tuva Langhelle Andersen")',
      validation: (Rule) => Rule.required(),
      group: 'general',
    }),
    defineField({
      name: 'photographerName',
      title: 'Your Name',
      type: 'string',
      description: 'Your full name as it appears on the site',
      validation: (Rule) => Rule.required(),
      group: 'general',
    }),
    defineField({
      name: 'email',
      title: 'Contact Email',
      type: 'string',
      description: 'Email address for contact form and inquiries',
      group: 'general',
    }),

    // SEO & Meta
    defineField({
      name: 'description',
      title: 'Site Description',
      type: 'text',
      rows: 3,
      description: 'Used for SEO - appears in search results (150-160 characters recommended)',
      validation: (Rule) => Rule.max(200),
      group: 'seo',
    }),
    defineField({
      name: 'keywords',
      title: 'SEO Keywords',
      type: 'array',
      of: [{ type: 'string' }],
      description: 'Keywords for search engines (e.g., photography, portraits, weddings)',
      options: {
        layout: 'tags',
      },
      group: 'seo',
    }),
    defineField({
      name: 'ogImage',
      title: 'Social Share Image',
      type: 'image',
      description: 'Image shown when your site is shared on social media (1200x630px recommended)',
      options: {
        hotspot: true,
      },
      group: 'seo',
    }),

    // Homepage Hero
    defineField({
      name: 'heroImage',
      title: 'Hero Background Image',
      type: 'image',
      description: 'Large background image for the homepage hero section',
      options: {
        hotspot: true,
      },
      group: 'hero',
    }),
    defineField({
      name: 'heroTagline',
      title: 'Hero Tagline',
      type: 'string',
      description: 'Short tagline below your name (e.g., "Capturing moments, creating memories")',
      group: 'hero',
    }),

    // Featured Photos Section
    defineField({
      name: 'featuredPhotosTitle',
      title: 'Featured Photos Title',
      type: 'string',
      description: 'Main heading for the featured photos section on homepage',
      group: 'featuredPhotos',
    }),
    defineField({
      name: 'featuredPhotosSubtitle',
      title: 'Featured Photos Subtitle',
      type: 'string',
      description: 'Subtitle text below the featured photos heading',
      group: 'featuredPhotos',
    }),

    // Call to Action Section
    defineField({
      name: 'ctaTitle',
      title: 'CTA Heading',
      type: 'string',
      description: 'The main heading for the call-to-action section',
      group: 'cta',
    }),
    defineField({
      name: 'ctaDescription',
      title: 'CTA Description',
      type: 'text',
      rows: 2,
      description: 'Short description below the heading',
      group: 'cta',
    }),
    defineField({
      name: 'ctaButtonText',
      title: 'CTA Button Text',
      type: 'string',
      description: 'Text for the call-to-action button',
      group: 'cta',
    }),

    // Social Media
    defineField({
      name: 'socialLinks',
      title: 'Social Media Links',
      type: 'object',
      group: 'social',
      fields: [
        { name: 'instagram', title: 'Instagram URL', type: 'url', description: 'https://instagram.com/yourusername' },
        { name: 'twitter', title: 'Twitter/X URL', type: 'url' },
        { name: 'facebook', title: 'Facebook URL', type: 'url' },
        { name: 'pinterest', title: 'Pinterest URL', type: 'url' },
        { name: 'linkedin', title: 'LinkedIn URL', type: 'url' },
        { name: 'youtube', title: 'YouTube URL', type: 'url' },
        { name: 'tiktok', title: 'TikTok URL', type: 'url' },
      ],
    }),

    // About Section
    defineField({
      name: 'profileImage',
      title: 'Profile Photo',
      type: 'image',
      description: 'Your photo for the about section',
      options: {
        hotspot: true,
      },
      group: 'about',
    }),
    defineField({
      name: 'bio',
      title: 'Bio / About Text',
      type: 'array',
      of: [{ type: 'block' }],
      description: 'Tell visitors about yourself and your photography',
      group: 'about',
    }),

    // Gallery Page
    defineField({
      name: 'galleryTitle',
      title: 'Gallery Title',
      type: 'string',
      description: 'Main heading for the gallery page',
      group: 'gallery',
    }),
    defineField({
      name: 'gallerySubtitle',
      title: 'Gallery Subtitle',
      type: 'string',
      description: 'Subtitle text below the gallery heading',
      group: 'gallery',
    }),

    // Shop Page
    defineField({
      name: 'shopTitle',
      title: 'Shop Title',
      type: 'string',
      description: 'Main heading for the shop page',
      group: 'shop',
    }),
    defineField({
      name: 'shopSubtitle',
      title: 'Shop Subtitle',
      type: 'string',
      description: 'Subtitle text below the shop heading',
      group: 'shop',
    }),
    defineField({
      name: 'shopEmptyMessage',
      title: 'Shop Empty Message',
      type: 'string',
      description: 'Message shown when no products are available',
      group: 'shop',
    }),

    // Journal Page
    defineField({
      name: 'journalTitle',
      title: 'Journal Title',
      type: 'string',
      description: 'Main heading for the journal/blog page',
      group: 'journal',
    }),
    defineField({
      name: 'journalSubtitle',
      title: 'Journal Subtitle',
      type: 'string',
      description: 'Subtitle text below the journal heading',
      group: 'journal',
    }),
    defineField({
      name: 'journalEmptyMessage',
      title: 'Journal Empty Message',
      type: 'string',
      description: 'Message shown when no posts are available',
      group: 'journal',
    }),

    // Contact Page
    defineField({
      name: 'contactTitle',
      title: 'Contact Title',
      type: 'string',
      description: 'Main heading for the contact page',
      group: 'contact',
    }),
    defineField({
      name: 'contactSubtitle',
      title: 'Contact Subtitle',
      type: 'string',
      description: 'Subtitle text below the contact heading',
      group: 'contact',
    }),
    defineField({
      name: 'contactResponseTime',
      title: 'Response Time Text',
      type: 'text',
      rows: 2,
      description: 'Information about your typical response time',
      group: 'contact',
    }),
    defineField({
      name: 'contactBookingInfo',
      title: 'Booking Info Text',
      type: 'text',
      rows: 3,
      description: 'Information for clients looking to book sessions',
      group: 'contact',
    }),
  ],
  preview: {
    select: {
      title: 'title',
      subtitle: 'photographerName',
      media: 'profileImage',
    },
    prepare({ title, subtitle, media }) {
      return {
        title: title || 'Site Settings',
        subtitle: subtitle || 'Configure your site',
        media,
      }
    },
  },
})
