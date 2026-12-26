import { site } from "@/content/site";

export const whatsappUrl = (text?: string) =>
  `https://wa.me/${site.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ""}`;

/** Lets a treatment card tell the booking form what was chosen. */
export const BOOK_EVENT = "majorelle:book";
