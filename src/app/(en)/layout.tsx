import "../globals.css";
import { fontsEn } from "../fonts";
import { Root } from "@/components/site/root";
import { en } from "@/content/en";
import { pageMetadata } from "@/lib/metadata";

export { viewport } from "@/lib/metadata";
export const metadata = pageMetadata(en);

export default function Layout({ children }: { children: React.ReactNode }) {
  return <Root t={en} fonts={fontsEn}>{children}</Root>;
}
