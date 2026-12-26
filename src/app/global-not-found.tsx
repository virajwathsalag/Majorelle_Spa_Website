import "./globals.css";
import type { Metadata } from "next";
import Link from "next/link";
import { fontsEn } from "./fonts";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = { title: "Page not found | Majorelle Spa" };

export default function NotFound() {
  return (
    <html lang="en" className={fontsEn}>
      <body>
        <main className="wrap grid min-h-svh content-center justify-items-start gap-6">
          <span className="logo-mark w-20" aria-hidden />
          <h1 className="t-2">This door leads nowhere</h1>
          <p className="t-lead max-w-[40ch]">The page you were looking for isn&apos;t here. The way back is short.</p>
          <div className="flex flex-wrap gap-3">
            <Button asChild><Link href="/">Back to the spa</Link></Button>
            <Button asChild variant="outline"><a href="/ar" lang="ar">العربية</a></Button>
          </div>
        </main>
      </body>
    </html>
  );
}
