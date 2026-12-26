import type { TreatmentId } from "./site";

export type Locale = "en" | "ar";

export type Content = {
  locale: Locale;
  dir: "ltr" | "rtl";
  meta: { title: string; description: string };
  skip: string;
  otherLanguage: { label: string; short: string; href: string; lang: Locale };
  nav: { label: string; menu: string; close: string; book: string; call: string; whatsapp: string; home: string; items: { href: string; label: string }[] };
  hero: { tagline: string; intro: string; alt: string };
  welcome: { before: string; after: string; text: string; link: string };
  spa: { title: string; text: string[]; receptionAlt: string; corridorAlt: string };
  bath: { title: string; intro: string; alt: string; steps: { title: string; text: string; alt: string }[]; book: string };
  treatments: {
    title: string;
    intro: string;
    book: string;
    ask: string;
    minutes: string;
    price: string;
    items: { id: TreatmentId; name: string; text: string; alt: string }[];
  };
  rooms: { title: string; text: string; facts: string[]; alt: string };
  gallery: { title: string; text: string; play: string; pause: string; items: Record<"entrance" | "walk" | "massageRoom" | "bathRoom" | "jacuzzi", { caption: string; alt: string }> };
  trust: { rating: string; ratingLink: string; title: string; questions: { q: string; a: string }[] };
  find: { title: string; address: string[]; text: string; directions: string; alt: string };
  booking: {
    title: string;
    treatment: string;
    people: string;
    day: string;
    time: string;
    today: string;
    tomorrow: string;
    pickDate: string;
    peopleOptions: string[];
    peopleNames: string[];
    timeOptions: { id: string; label: string; phrase: string }[];
    preview: string;
    /** Tokens: {treatment} {people} {day} {time} */
    message: string;
    treatmentPhrases: Record<TreatmentId | "any", string>;
    peoplePhrase: string;
    dayPhrase: string;
    send: string;
    note: string;
    or: string;
  };
  footer: { hotel: string; facebook: string; privacy: string };
};
