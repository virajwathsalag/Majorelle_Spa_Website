import "../globals.css";
import { fontsAr } from "../fonts";
import { Root } from "@/components/site/root";
import { ar } from "@/content/ar";
import { pageMetadata } from "@/lib/metadata";

export { viewport } from "@/lib/metadata";
export const metadata = pageMetadata(ar);

export default function Layout({ children }: { children: React.ReactNode }) {
  return <Root t={ar} fonts={fontsAr}>{children}</Root>;
}
