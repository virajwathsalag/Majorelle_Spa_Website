import { site } from "@/content/site";
import type { Content } from "@/content/types";

export function Footer({ t }: { t: Content }) {
  return (
    <footer className="bg-walnut text-background">
      <div className="wrap flex flex-wrap items-center gap-x-10 gap-y-6 pt-10 pb-12 text-[16px] max-lg:pb-32">
        <span className="logo-mark w-16" aria-hidden />
        <div className="me-auto grid gap-1">
          <p>{t.footer.hotel}</p>
          <p className="text-background/75">{t.footer.privacy}</p>
        </div>
        <ul className="flex flex-wrap gap-x-7">
          <li><a href={`tel:${site.phone}`} className="inline-flex min-h-11 items-center"><span className="link-hover" dir="ltr">{site.phoneLabel}</span></a></li>
          <li><a href={site.facebook} target="_blank" rel="noopener" className="inline-flex min-h-11 items-center"><span className="link-hover">{t.footer.facebook}</span></a></li>
          <li><a href={t.otherLanguage.href} lang={t.otherLanguage.lang} hrefLang={t.otherLanguage.lang} className="inline-flex min-h-11 items-center"><span className="link-hover">{t.otherLanguage.label}</span></a></li>
        </ul>
      </div>
    </footer>
  );
}
