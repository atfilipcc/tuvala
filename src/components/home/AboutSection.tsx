"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { PortableText } from "@portabletext/react";
import { urlForHQ } from "@/sanity/lib/image";
import type { SiteSettings } from "@/sanity/lib/types";

interface AboutSectionProps {
  settings: SiteSettings | null;
}

export function AboutSection({ settings }: AboutSectionProps) {
  if (!settings?.bio && !settings?.profileImage) {
    return null;
  }

  return (
    <section className="py-24 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Circular Image */}
          {settings.profileImage && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="flex justify-center lg:justify-start"
            >
              <div className="relative w-72 h-72 md:w-96 md:h-96 rounded-full overflow-hidden shadow-2xl shadow-black/20">
                <Image
                  src={urlForHQ(settings.profileImage)
                    .width(800)
                    .height(800)
                    .url()}
                  alt={settings.photographerName || "Profile photo"}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 288px, 384px"
                />
              </div>
            </motion.div>
          )}

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center lg:text-left"
          >
            <h2 className="font-playfair text-3xl md:text-4xl font-semibold mb-6">
              About me
            </h2>

            {settings.bio && (
              <div className="prose text-foreground-muted mb-8">
                <PortableText value={settings.bio} />
              </div>
            )}

            <Link
              href="/contact"
              className="inline-block border border-accent text-accent hover:bg-accent hover:text-background font-medium px-8 py-3 rounded-sm transition-colors duration-200 uppercase tracking-widest text-sm"
            >
              Work With Me
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
