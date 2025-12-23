import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'
import { client, isSanityConfigured } from '@/sanity/lib/client'
import { BLOG_POST_BY_SLUG_QUERY, BLOG_POSTS_QUERY } from '@/sanity/lib/queries'
import type { BlogPost } from '@/sanity/lib/types'
import { urlFor } from '@/sanity/lib/image'
import { BlogContent } from '@/components/blog/BlogContent'
import { ArrowLeft, Calendar } from 'lucide-react'

interface BlogPostPageProps {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  if (!isSanityConfigured) return []
  
  try {
    const posts = await client.fetch<BlogPost[]>(BLOG_POSTS_QUERY)
    return posts.map((post) => ({
      slug: post.slug.current,
    }))
  } catch {
    return []
  }
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  if (!isSanityConfigured) return { title: 'Blog Post' }
  
  const { slug } = await params
  try {
    const post = await client.fetch<BlogPost>(BLOG_POST_BY_SLUG_QUERY, { slug })
    if (!post) return { title: 'Post Not Found' }
    return {
      title: post.title,
      description: post.excerpt || `Read ${post.title}`,
      openGraph: post.featuredImage
        ? { images: [urlFor(post.featuredImage).width(1200).height(630).url()] }
        : undefined,
    }
  } catch {
    return { title: 'Blog Post' }
  }
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  if (!isSanityConfigured) {
    notFound()
  }

  const { slug } = await params
  let post: BlogPost | null = null
  
  try {
    post = await client.fetch<BlogPost>(BLOG_POST_BY_SLUG_QUERY, { slug })
  } catch {
    notFound()
  }

  if (!post) {
    notFound()
  }

  return (
    <article className="page-transition pt-24 pb-16">
      {/* Header */}
      <header className="py-8 px-4">
        <div className="max-w-4xl mx-auto">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-foreground-muted hover:text-foreground transition-colors mb-8"
          >
            <ArrowLeft size={16} />
            <span className="text-sm uppercase tracking-widest">Back to Journal</span>
          </Link>

          <h1 className="font-playfair text-3xl md:text-5xl font-semibold mb-6 leading-tight">
            {post.title}
          </h1>

          <div className="flex flex-wrap items-center gap-4 text-foreground-muted mb-8">
            {post.publishedAt && (
              <div className="flex items-center gap-2">
                <Calendar size={16} />
                <time dateTime={post.publishedAt}>
                  {new Date(post.publishedAt).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                  })}
                </time>
              </div>
            )}

            {post.categories && post.categories.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {post.categories.map((category) => (
                  <span
                    key={category._id}
                    className="bg-card px-3 py-1 rounded-sm text-sm"
                  >
                    {category.title}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Featured Image */}
      {post.featuredImage && (
        <div className="px-4 mb-12">
          <div className="max-w-5xl mx-auto">
            <div className="relative aspect-[21/9] overflow-hidden rounded-sm">
              <Image
                src={urlFor(post.featuredImage).width(1400).height(600).url()}
                alt={post.title}
                fill
                priority
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 1024px"
              />
            </div>
          </div>
        </div>
      )}

      {/* Content */}
      <div className="px-4">
        <div className="max-w-3xl mx-auto">
          {post.content ? (
            <BlogContent content={post.content} />
          ) : (
            <p className="text-foreground-muted">No content available.</p>
          )}
        </div>
      </div>

      {/* Footer CTA */}
      <footer className="mt-16 pt-12 px-4 border-t border-border">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-foreground-muted mb-4">Enjoyed this story?</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/gallery"
              className="inline-block border border-border hover:border-accent text-foreground hover:text-accent font-medium px-6 py-2 rounded-sm transition-colors duration-200 uppercase tracking-widest text-sm"
            >
              View Gallery
            </Link>
            <Link
              href="/contact"
              className="inline-block bg-accent hover:bg-accent-hover text-background font-medium px-6 py-2 rounded-sm transition-colors duration-200 uppercase tracking-widest text-sm"
            >
              Get in Touch
            </Link>
          </div>
        </div>
      </footer>
    </article>
  )
}
