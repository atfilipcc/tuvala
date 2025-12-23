import Link from "next/link";
import { client, isSanityConfigured } from "@/sanity/lib/client";
import {
  SITE_SETTINGS_QUERY,
  FEATURED_GALLERIES_QUERY,
  FEATURED_PHOTOS_QUERY,
} from "@/sanity/lib/queries";
import type { SiteSettings, Gallery, Photo } from "@/sanity/lib/types";
import { HeroSection } from "@/components/home/HeroSection";
import { FeaturedGalleries } from "@/components/home/FeaturedGalleries";
import { FeaturedPhotos } from "@/components/home/FeaturedPhotos";
import { AboutSection } from "@/components/home/AboutSection";
import { Separator } from "@/components/ui/Separator";

export default async function HomePage() {
  let settings: SiteSettings | null = null;
  let galleries: Gallery[] = [];
  let photos: Photo[] = [];

  if (isSanityConfigured) {
    try {
      [settings, galleries, photos] = await Promise.all([
        client.fetch<SiteSettings>(SITE_SETTINGS_QUERY),
        client.fetch<Gallery[]>(FEATURED_GALLERIES_QUERY),
        client.fetch<Photo[]>(FEATURED_PHOTOS_QUERY),
      ]);
    } catch {
      // Sanity not configured or fetch failed - use empty defaults
    }
  }

  return (
    <div className="page-transition">
      <HeroSection settings={settings} />

      {photos && photos.length > 0 && <FeaturedPhotos photos={photos} settings={settings} />}

      {galleries && galleries.length > 0 && (
        <FeaturedGalleries galleries={galleries} />
      )}

      <Separator />

      <AboutSection settings={settings} />

      {/* CTA Section */}
      <section className="py-24 bg-background-secondary">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="font-playfair text-3xl md:text-4xl font-semibold mb-6">
            {settings?.ctaTitle || "[CTA Heading - Set in Studio]"}
          </h2>
          <p className="text-foreground-muted text-lg mb-8 max-w-2xl mx-auto">
            {settings?.ctaDescription ||
              "[CTA description text - Set in Studio]"}
          </p>
          <Link
            href="/contact"
            className="inline-block bg-accent hover:bg-accent-hover text-background font-medium px-8 py-3 rounded-sm transition-colors duration-200 uppercase tracking-widest text-sm"
          >
            {settings?.ctaButtonText || "Get in Touch"}
          </Link>
        </div>
      </section>
    </div>
  );
}
