"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { urlForHQ } from "@/sanity/lib/image";
import type { Photo } from "@/sanity/lib/types";
import { Calendar, MapPin, Camera, Tag, ShoppingBag } from "lucide-react";
import { formatPrice } from "@/lib/currency";

interface PhotoDetailProps {
  photo: Photo;
}

export function PhotoDetail({ photo }: PhotoDetailProps) {
  return (
    <section className="px-4 pb-16">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Main Image */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2"
          >
            <div className="relative aspect-[4/3] overflow-hidden rounded-sm bg-card">
              <Image
                src={urlForHQ(photo.image).width(1920).height(1440).url()}
                alt={photo.alt}
                fill
                priority
                className="object-contain"
                sizes="(max-width: 1024px) 100vw, 66vw"
              />
            </div>
          </motion.div>

          {/* Details Sidebar */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-1"
          >
            <h1 className="font-playfair text-3xl md:text-4xl font-semibold mb-4">
              {photo.title}
            </h1>

            {photo.description && (
              <p className="text-foreground-muted text-lg mb-6 leading-relaxed">
                {photo.description}
              </p>
            )}

            <div className="space-y-4 mb-8">
              {photo.takenAt && (
                <div className="flex items-center gap-3 text-foreground-muted">
                  <Calendar size={18} />
                  <span>
                    {new Date(photo.takenAt).toLocaleDateString("nb-NO", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </span>
                </div>
              )}

              {photo.location && (
                <div className="flex items-center gap-3 text-foreground-muted">
                  <MapPin size={18} />
                  <span>{photo.location}</span>
                </div>
              )}

              {photo.camera && (
                <div className="flex items-center gap-3 text-foreground-muted">
                  <Camera size={18} />
                  <span>{photo.camera}</span>
                </div>
              )}

              {photo.categories && photo.categories.length > 0 && (
                <div className="flex items-center gap-3 text-foreground-muted">
                  <Tag size={18} />
                  <div className="flex flex-wrap gap-2">
                    {photo.categories.map((category) => (
                      <span
                        key={category._id}
                        className="bg-card px-2 py-1 rounded-sm text-sm"
                      >
                        {category.title}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Purchase Section */}
            {photo.isForSale && photo.price && (
              <div className="border-t border-border pt-6">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-foreground-muted">Price</span>
                  <span className="font-playfair text-2xl text-accent">
                    {formatPrice(photo.price)}
                  </span>
                </div>
                <Link
                  href={`/shop?photo=${photo.slug.current}`}
                  className="flex items-center justify-center gap-2 w-full bg-accent hover:bg-accent-hover text-background font-medium py-3 rounded-sm transition-colors duration-200 uppercase tracking-widest text-sm"
                >
                  <ShoppingBag size={18} />
                  Purchase Print
                </Link>
              </div>
            )}

            {/* Gallery Link */}
            {photo.gallery && (
              <div className="border-t border-border pt-6 mt-6">
                <p className="text-foreground-muted text-sm mb-2">
                  From Collection
                </p>
                <Link
                  href={`/gallery/${photo.gallery.slug.current}`}
                  className="text-accent hover:text-accent-hover transition-colors font-medium"
                >
                  {photo.gallery.title} →
                </Link>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
