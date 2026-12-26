import { MapPinIcon, PhoneIcon } from "lucide-react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { site } from "@/content/site";
import type { Content } from "@/content/types";
import hotel from "@/images/hotel.jpg";

export function FindUs({ t }: { t: Content }) {
  return (
    <section id="find-us" tabIndex={-1} className="bg-secondary outline-none">
      <div className="grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <div className="section px-(--gutter) lg:self-center xl:ps-[max(var(--gutter),calc((100vw-1520px)/2+var(--gutter)))]">
          <h2 data-lines className="t-2">{t.find.title}</h2>
          <div data-reveal>
            <address className="t-lead mt-8 not-italic">
              {t.find.address.map((l) => <span key={l} className="block">{l}</span>)}
            </address>
            <p className="mt-6 max-w-[40ch]">{t.find.text}</p>
            <div className="mt-10 flex flex-wrap gap-3">
              <Button asChild size="lg"><a href={site.maps} target="_blank" rel="noopener"><MapPinIcon strokeWidth={1.5} aria-hidden />{t.find.directions}</a></Button>
              <Button asChild size="lg" variant="outline" className="border-foreground/40 bg-transparent hover:border-foreground hover:bg-background"><a href={`tel:${site.phone}`}><PhoneIcon strokeWidth={1.5} aria-hidden /><span dir="ltr">{site.phoneLabel}</span></a></Button>
            </div>
          </div>
        </div>
        <div data-parallax className="relative aspect-square overflow-hidden lg:aspect-auto lg:min-h-[760px]">
          <Image src={hotel} alt={t.find.alt} fill placeholder="blur" quality={72} sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover object-[50%_96%]" />
        </div>
      </div>
    </section>
  );
}
