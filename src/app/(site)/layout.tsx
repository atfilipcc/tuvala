import { Navigation } from "@/components/ui/Navigation";
import { Footer } from "@/components/ui/Footer";
import { StructuredData } from "@/components/seo/StructuredData";
import { PixelCat } from "@/components/game/PixelCat";
import { client, isSanityConfigured } from "@/sanity/lib/client";
import { SITE_SETTINGS_QUERY } from "@/sanity/lib/queries";
import type { SiteSettings } from "@/sanity/lib/types";

async function getSiteSettings(): Promise<SiteSettings | null> {
  if (!isSanityConfigured) return null;

  try {
    return await client.fetch<SiteSettings>(SITE_SETTINGS_QUERY);
  } catch {
    return null;
  }
}

export default async function SiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const settings = await getSiteSettings();

  return (
    <div className="min-h-screen flex flex-col">
      <StructuredData settings={settings} />
      <Navigation settings={settings} />
      <main className="flex-1">{children}</main>
      <Footer settings={settings} />
      <PixelCat />
    </div>
  );
}
