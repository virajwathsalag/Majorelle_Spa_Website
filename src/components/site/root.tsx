import type { Content } from "@/content/types";

const markSeen =
  "try{if(sessionStorage.getItem('seen'))document.documentElement.dataset.seen='1';sessionStorage.setItem('seen','1')}catch(e){}";

/** The <html> shell shared by the English and Arabic root layouts. */
export function Root({ t, fonts, children }: { t: Content; fonts: string; children: React.ReactNode }) {
  return (
    <html lang={t.locale} dir={t.dir} className={fonts} suppressHydrationWarning>
      <body>
        <script dangerouslySetInnerHTML={{ __html: markSeen }} />
        <a
          href="#main"
          className="fixed start-4 top-4 z-[70] -translate-y-24 rounded-full bg-background px-5 py-3 focus:translate-y-0"
        >
          {t.skip}
        </a>
        {children}
      </body>
    </html>
  );
}
