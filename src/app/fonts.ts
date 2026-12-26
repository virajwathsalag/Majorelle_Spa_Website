import { El_Messiri, Figtree, IBM_Plex_Sans_Arabic, Italiana } from "next/font/google";

const italiana = Italiana({ weight: "400", subsets: ["latin"], variable: "--font-wordmark", display: "swap" });
const italianaDisplay = Italiana({ weight: "400", subsets: ["latin"], variable: "--font-display", display: "swap" });
const figtree = Figtree({ subsets: ["latin"], variable: "--font-body", display: "swap" });
const messiri = El_Messiri({ weight: "500", subsets: ["arabic", "latin"], variable: "--font-display", display: "swap" });
const plexArabic = IBM_Plex_Sans_Arabic({ weight: ["400", "500"], subsets: ["arabic", "latin"], variable: "--font-body", display: "swap" });

export const fontsEn = `${italiana.variable} ${italianaDisplay.variable} ${figtree.variable}`;
export const fontsAr = `${italiana.variable} ${messiri.variable} ${plexArabic.variable}`;
