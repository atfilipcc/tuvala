import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Playfair_Display } from "next/font/google";
import "./globals.css";
import { client, isSanityConfigured } from "@/sanity/lib/client";
import { SITE_SETTINGS_QUERY } from "@/sanity/lib/queries";
import type { SiteSettings } from "@/sanity/lib/types";
import { urlFor } from "@/sanity/lib/image";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

// Placeholder values - these show when CMS content is not configured
const defaults = {
  title: "[Site Title - Set in Studio]",
  description:
    "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore.",
  keywords: ["placeholder", "keywords", "set-in-studio"],
};

export async function generateMetadata(): Promise<Metadata> {
  let settings: SiteSettings | null = null;

  if (isSanityConfigured) {
    try {
      settings = await client.fetch<SiteSettings>(SITE_SETTINGS_QUERY);
    } catch {
      // Use defaults if fetch fails
    }
  }

  const title = settings?.title || defaults.title;
  const description = settings?.description || defaults.description;
  const keywords = settings?.keywords || defaults.keywords;
  const photographerName = settings?.photographerName || defaults.title;

  const ogImageUrl = settings?.ogImage
    ? urlFor(settings.ogImage).width(1200).height(630).url()
    : "/og-image.jpg";

  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: `${title} | Photography`,
      template: `%s | ${photographerName}`,
    },
    description,
    keywords,
    authors: [{ name: photographerName }],
    creator: photographerName,
    openGraph: {
      type: "website",
      locale: "en_US",
      url: siteUrl,
      siteName: `${photographerName} Photography`,
      title: `${title} | Photography`,
      description,
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: `${photographerName} Photography`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | Photography`,
      description,
      images: [ogImageUrl],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
  };
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#faf8f6" },
    { media: "(prefers-color-scheme: dark)", color: "#1a1614" },
  ],
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${cormorant.variable} ${playfair.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
