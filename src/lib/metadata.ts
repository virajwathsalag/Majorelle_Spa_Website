import type { Metadata, Viewport } from "next";
import { site } from "@/content/site";
import type { Content } from "@/content/types";

export const viewport: Viewport = { themeColor: "#fcf7f1", viewportFit: "cover" };

export function pageMetadata(t: Content): Metadata {
  const path = t.locale === "ar" ? "/ar" : "/";
  return {
    metadataBase: new URL(site.url),
    title: t.meta.title,
    description: t.meta.description,
    alternates: { canonical: path, languages: { en: "/", ar: "/ar", "x-default": "/" } },
    robots: t.locale === "ar" && !site.arabicReviewed ? { index: false, follow: true } : undefined,
    openGraph: {
      type: "website",
      siteName: site.name,
      title: t.meta.title,
      description: t.meta.description,
      url: path,
      locale: t.locale === "ar" ? "ar_AE" : "en_AE",
      images: [{ url: "/og.jpg", width: 1200, height: 630, alt: t.hero.alt }],
    },
    twitter: { card: "summary_large_image" },
  };
}

export const businessJsonLd = (t: Content) => ({
  "@context": "https://schema.org",
  "@type": "DaySpa",
  name: site.name,
  description: t.meta.description,
  url: site.url,
  image: `${site.url}/og.jpg`,
  telephone: site.phone,
  address: {
    "@type": "PostalAddress",
    streetAddress: "Mirage Bab Al Bahr Hotel and Resort, Al Faqeet Road",
    addressLocality: "Dibba",
    addressRegion: "Fujairah",
    addressCountry: "AE",
  },
  geo: { "@type": "GeoCoordinates", latitude: site.geo.lat, longitude: site.geo.lng },
  hasMap: site.maps,
  sameAs: [site.facebook],
});
