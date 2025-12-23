import { Metadata } from 'next'
import { client, isSanityConfigured } from '@/sanity/lib/client'
import { BLOG_POSTS_QUERY, SITE_SETTINGS_QUERY } from '@/sanity/lib/queries'
import type { BlogPost, SiteSettings } from '@/sanity/lib/types'
import { BlogGrid } from '@/components/blog/BlogGrid'

export const metadata: Metadata = {
  title: 'Journal',
  description: 'Stories, behind-the-scenes, and photography insights',
}

export default async function BlogPage() {
  let posts: BlogPost[] = []
  let settings: SiteSettings | null = null

  if (isSanityConfigured) {
    try {
      [posts, settings] = await Promise.all([
        client.fetch<BlogPost[]>(BLOG_POSTS_QUERY),
        client.fetch<SiteSettings>(SITE_SETTINGS_QUERY),
      ])
    } catch {
      // Sanity not configured or fetch failed
    }
  }

  return (
    <div className="page-transition pt-24 pb-16">
      {/* Hero */}
      <section className="py-16 px-4 text-center">
        <h1 className="font-playfair text-4xl md:text-5xl font-semibold mb-4">
          {settings?.journalTitle || 'Journal'}
        </h1>
        <p className="text-foreground-muted text-lg max-w-2xl mx-auto">
          {settings?.journalSubtitle || 'Stories behind the lens, creative insights, and photography adventures'}
        </p>
      </section>

      {/* Blog Posts */}
      {posts && posts.length > 0 ? (
        <section className="px-4 pb-16">
          <div className="max-w-6xl mx-auto">
            <BlogGrid posts={posts} />
          </div>
        </section>
      ) : (
        <section className="py-24 px-4 text-center">
          <p className="text-foreground-muted text-lg">
            {settings?.journalEmptyMessage || 'No posts yet. Check back soon for stories and insights!'}
          </p>
        </section>
      )}
    </div>
  )
}
