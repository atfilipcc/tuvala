'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import { urlFor } from '@/sanity/lib/image'
import type { BlogPost } from '@/sanity/lib/types'
import { Calendar, ArrowRight } from 'lucide-react'

interface BlogGridProps {
  posts: BlogPost[]
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
    },
  },
}

export function BlogGrid({ posts }: BlogGridProps) {
  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="grid grid-cols-1 md:grid-cols-2 gap-8"
    >
      {posts.map((post, index) => (
        <motion.article 
          key={post._id} 
          variants={itemVariants}
          className={index === 0 ? 'md:col-span-2' : ''}
        >
          <Link href={`/blog/${post.slug.current}`} className="group block">
            {/* Featured Image */}
            {post.featuredImage && (
              <div className={`relative overflow-hidden rounded-sm bg-card mb-4 ${
                index === 0 ? 'aspect-[21/9]' : 'aspect-[16/10]'
              }`}>
                <Image
                  src={urlFor(post.featuredImage)
                    .width(index === 0 ? 1200 : 600)
                    .height(index === 0 ? 514 : 375)
                    .url()}
                  alt={post.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes={index === 0 
                    ? "(max-width: 768px) 100vw, 1200px" 
                    : "(max-width: 768px) 100vw, 50vw"
                  }
                />
              </div>
            )}

            {/* Content */}
            <div className={index === 0 ? 'max-w-3xl' : ''}>
              {/* Categories */}
              {post.categories && post.categories.length > 0 && (
                <div className="flex flex-wrap gap-2 mb-3">
                  {post.categories.map((category) => (
                    <span
                      key={category._id}
                      className="text-accent text-xs uppercase tracking-widest"
                    >
                      {category.title}
                    </span>
                  ))}
                </div>
              )}

              <h2 className={`font-playfair font-semibold text-foreground group-hover:text-accent transition-colors mb-2 ${
                index === 0 ? 'text-2xl md:text-3xl' : 'text-xl md:text-2xl'
              }`}>
                {post.title}
              </h2>

              {post.excerpt && (
                <p className="text-foreground-muted line-clamp-2 mb-4">
                  {post.excerpt}
                </p>
              )}

              <div className="flex items-center justify-between">
                {post.publishedAt && (
                  <div className="flex items-center gap-2 text-foreground-muted text-sm">
                    <Calendar size={14} />
                    <time dateTime={post.publishedAt}>
                      {new Date(post.publishedAt).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'short',
                        day: 'numeric',
                      })}
                    </time>
                  </div>
                )}

                <span className="flex items-center gap-1 text-accent text-sm">
                  Read More
                  <ArrowRight 
                    size={14} 
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  />
                </span>
              </div>
            </div>
          </Link>
        </motion.article>
      ))}
    </motion.div>
  )
}

