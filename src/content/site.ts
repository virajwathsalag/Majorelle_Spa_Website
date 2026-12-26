/** Business facts used by both languages. Change them here once. */
export const site = {
  name: "Majorelle Spa",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  phone: "+971506603295",
  phoneLabel: "+971 50 660 3295",
  whatsapp: "971506603295",
  facebook: "https://www.facebook.com/profile.php?id=61582242249825",
  maps: "https://www.google.com/maps/search/?api=1&query=Majorelle%20Spa%20Mirage%20Bab%20Al%20Bahr%20Hotel%20Dibba",
  geo: { lat: 25.5827032, lng: 56.3548008 },
  rating: { score: "5.0", reviews: 8 },
  /** Set to true once a native speaker has checked src/content/ar.ts.
   *  Until then search engines are asked not to list the Arabic page. */
  arabicReviewed: false,
} as const;

export type TreatmentId = "bath" | "massage" | "jacuzzi";

/** Add the owner's real figures here. While a value is null the site says
 *  "Ask us for length and price" instead of showing a number. */
export const treatmentFacts: Record<
  TreatmentId,
  { minutes: number | null; priceAed: number | null }
> = {
  bath: { minutes: null, priceAed: null },
  massage: { minutes: null, priceAed: null },
  jacuzzi: { minutes: null, priceAed: null },
};
