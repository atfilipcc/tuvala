'use client'

import { useState, useRef } from 'react'
import { motion } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import { urlForHQ } from '@/sanity/lib/image'
import type { SiteSettings } from '@/sanity/lib/types'
import { ArrowDown } from 'lucide-react'
import { PrismaticBackground } from './PrismaticBackground'

interface HeroSectionProps {
  settings: SiteSettings | null
}

export function HeroSection({ settings }: HeroSectionProps) {
  const hasProfileImage = settings?.profileImage
  const hasHeroImage = settings?.heroImage
  const sectionRef = useRef<HTMLElement>(null)
  const [mousePosition, setMousePosition] = useState({ x: 0.5, y: 0.5 })

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (!sectionRef.current) return
    
    const rect = sectionRef.current.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width
    const y = (e.clientY - rect.top) / rect.height
    
    setMousePosition({ x, y })
  }

  const handleMouseLeave = () => {
    setMousePosition({ x: 0.5, y: 0.5 })
  }

  return (
    <section 
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative min-h-screen flex items-center overflow-hidden"
    >
      {/* Prismatic rainbow background */}
      <PrismaticBackground mouseX={mousePosition.x} mouseY={mousePosition.y} />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-28 lg:pt-28 lg:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left side - Content */}
          <div className="text-center lg:text-left order-2 lg:order-1">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="inline-block mb-4"
            >
              <span className="text-accent uppercase tracking-[0.3em] text-xs font-medium">
                Photography
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="font-playfair text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-semibold text-foreground mb-6 leading-[1.1]"
            >
              {settings?.photographerName || '[Your Name Here]'}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="text-foreground-muted text-lg md:text-xl lg:text-2xl mb-10 font-light max-w-xl mx-auto lg:mx-0"
            >
              {settings?.heroTagline || '[Your tagline goes here - Set in Studio]'}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.7 }}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
            >
              <Link
                href="/gallery"
                className="inline-block bg-accent hover:bg-accent-hover text-background font-medium px-8 py-4 rounded-sm transition-all duration-300 uppercase tracking-widest text-sm hover:translate-y-[-2px] hover:shadow-lg hover:shadow-accent/20"
              >
                View Gallery
              </Link>
              <Link
                href="/contact"
                className="inline-block border border-foreground/30 text-foreground hover:border-foreground hover:bg-foreground hover:text-background font-medium px-8 py-4 rounded-sm transition-all duration-300 uppercase tracking-widest text-sm"
              >
                Get in Touch
              </Link>
            </motion.div>
          </div>

          {/* Right side - Photo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="relative order-1 lg:order-2"
          >
            <div className="relative aspect-[3/4] max-w-md mx-auto lg:max-w-none">
              {/* Decorative frames */}
              <div className="absolute -inset-3 border border-accent/30 rounded-lg" />
              <div className="absolute -inset-6 border border-accent/15 rounded-lg hidden md:block" />
              
              {/* Corner accents */}
              <div className="absolute -top-3 -left-3 w-8 h-8 border-t-2 border-l-2 border-accent/50 rounded-tl-lg" />
              <div className="absolute -top-3 -right-3 w-8 h-8 border-t-2 border-r-2 border-accent/50 rounded-tr-lg" />
              <div className="absolute -bottom-3 -left-3 w-8 h-8 border-b-2 border-l-2 border-accent/50 rounded-bl-lg" />
              <div className="absolute -bottom-3 -right-3 w-8 h-8 border-b-2 border-r-2 border-accent/50 rounded-br-lg" />
              
              {/* Main image container */}
              <div className="relative w-full h-full overflow-hidden rounded-lg shadow-2xl shadow-black/40 ring-1 ring-white/10">
                {hasProfileImage ? (
                  <Image
                    src={urlForHQ(settings.profileImage!).width(800).height(1067).url()}
                    alt={settings?.photographerName || 'Profile photo'}
                    fill
                    priority
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                ) : hasHeroImage ? (
                  <Image
                    src={urlForHQ(settings.heroImage!).width(800).height(1067).url()}
                    alt={settings?.photographerName || 'Profile photo'}
                    fill
                    priority
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                ) : (
                  // Placeholder when no image
                  <div className="absolute inset-0 flex items-center justify-center bg-background-secondary">
                    <div className="text-center p-8">
                      <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-accent/10 flex items-center justify-center">
                        <span className="font-playfair text-4xl text-accent">?</span>
                      </div>
                      <p className="text-foreground-muted text-sm">
                        Add a profile photo in the Studio
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          className="cursor-pointer"
        >
          <ArrowDown className="text-foreground-muted hover:text-accent transition-colors" size={24} />
        </motion.div>
      </motion.div>
    </section>
  )
}
