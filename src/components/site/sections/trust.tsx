import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { site } from "@/content/site";
import type { Content } from "@/content/types";
import { StarRule } from "../icons";

export function Trust({ t }: { t: Content }) {
  return (
    <section className="wrap pb-(--section)">
      <StarRule className="mb-(--section)" />
      <div className="grid gap-x-[8vw] gap-y-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.35fr)]">
        <div data-reveal>
          <p className="font-[family-name:var(--font-wordmark)] text-[clamp(120px,17vw,270px)] leading-[0.8] text-primary" dir="ltr" lang="en">{site.rating.score}</p>
          <p className="t-lead mt-7">{t.trust.rating}</p>
          <a href={site.maps} target="_blank" rel="noopener" className="link mt-4 inline-block py-1 font-medium">{t.trust.ratingLink}</a>
        </div>
        <div>
          <h2 data-lines className="t-2">{t.trust.title}</h2>
          <Accordion type="single" collapsible className="mt-8" dir={t.dir}>
            {t.trust.questions.map(({ q, a }) => (
              <AccordionItem key={q} value={q}>
                <AccordionTrigger className="t-lead font-sans">{q}</AccordionTrigger>
                <AccordionContent className="max-w-[60ch] pe-10">{a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
