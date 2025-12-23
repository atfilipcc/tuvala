"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { urlForThumb } from "@/sanity/lib/image";
import type { Photo, SiteSettings } from "@/sanity/lib/types";

interface FeaturedPhotosProps {
  photos: Photo[];
  settings?: SiteSettings | null;
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
    },
  },
};

export function FeaturedPhotos({ photos, settings }: FeaturedPhotosProps) {
  return (
    <section className="py-24 px-4">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-playfair text-3xl md:text-4xl font-semibold mb-4">
            {settings?.featuredPhotosTitle ||
              "[Featured Photos Title - Set in Studio]"}
          </h2>
          <p className="text-foreground-muted max-w-2xl mx-auto">
            {settings?.featuredPhotosSubtitle ||
              "[Featured Photos Subtitle - Set in Studio]"}
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {photos.map((photo) => (
            <motion.div
              key={photo._id}
              variants={itemVariants}
              className="group"
            >
              <Link href={`/gallery/photo/${photo.slug.current}`}>
                <div className="relative aspect-[4/5] overflow-hidden rounded-sm bg-card">
                  <Image
                    src={urlForThumb(photo.image).width(800).height(1000).url()}
                    alt={photo.alt}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-background/0 group-hover:bg-background/40 transition-colors duration-300" />
                  <div className="absolute inset-0 flex items-end p-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div>
                      <h3 className="font-playfair text-xl font-medium text-foreground">
                        {photo.title}
                      </h3>
                      {photo.gallery && (
                        <p className="text-foreground-muted text-sm mt-1">
                          {photo.gallery.title}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="text-center mt-12"
        >
          <Link
            href="/gallery"
            className="inline-block border border-border hover:border-accent text-foreground hover:text-accent font-medium px-8 py-3 rounded-sm transition-colors duration-200 uppercase tracking-widest text-sm"
          >
            View All Photos
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
