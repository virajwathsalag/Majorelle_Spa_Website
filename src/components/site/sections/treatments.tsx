import Image, { type StaticImageData } from "next/image";
import { treatmentFacts, type TreatmentId } from "@/content/site";
import type { Content } from "@/content/types";
import jacuzzi from "@/images/jacuzzi.jpg";
import massage from "@/images/massage.jpg";
import water from "@/images/water.jpg";
import { cn } from "@/lib/utils";
import { BookButton } from "../book-button";

const photos: Record<TreatmentId, { src: StaticImageData; position: string }> = {
  bath: { src: water, position: "50% 22%" },
  massage: { src: massage, position: "42% 50%" },
  jacuzzi: { src: jacuzzi, position: "30% 100%" },
};

function facts(t: Content["treatments"], id: TreatmentId) {
  const { minutes, priceAed } = treatmentFacts[id];
  const parts = [
    minutes && t.minutes.replace("{n}", String(minutes)),
    priceAed && t.price.replace("{n}", String(priceAed)),
  ].filter(Boolean);
  return parts.length ? parts.join(" · ") : t.ask;
}

export function Treatments({ t }: { t: Content }) {
  const copy = t.treatments;
  return (
    <section id="treatments" tabIndex={-1} className="section bg-muted outline-none">
      <div className="wrap">
        <div className="mb-[clamp(36px,4.5vw,72px)] flex flex-wrap items-end justify-between gap-x-12 gap-y-5">
          <h2 data-lines className="t-2">{copy.title}</h2>
          <p data-reveal className="t-lead max-w-[26em]">{copy.intro}</p>
        </div>
        <ul className="grid gap-5 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:grid-rows-2">
          {copy.items.map((item, i) => {
            const lead = i === 0;
            const photo = photos[item.id];
            return (
              <li
                key={item.id}
                data-reveal
                className={cn("group grid overflow-hidden rounded-md bg-card", lead ? "lg:row-span-2 lg:grid-rows-[1fr_auto]" : "sm:grid-cols-[minmax(0,46%)_minmax(0,1fr)]")}
              >
                <div className={cn("relative overflow-hidden", lead ? "aspect-[4/3] lg:aspect-auto lg:min-h-[440px]" : "aspect-[3/2] sm:aspect-auto sm:min-h-[320px]")}>
                  <Image
                    src={photo.src}
                    alt={item.alt}
                    fill placeholder="blur"
                    quality={72}
                    sizes={lead ? "(min-width: 1024px) 52vw, 94vw" : "(min-width: 1024px) 34vw, (min-width: 640px) 60vw, 100vw"}
                    className="object-cover transition-transform duration-[1.6s] ease-calm group-hover:scale-[1.035]"
                    style={{ objectPosition: photo.position }}
                  />
                </div>
                <div className={cn("flex p-7 xl:p-9", lead ? "flex-wrap items-end justify-between gap-x-10 gap-y-7" : "flex-col items-start justify-between gap-7")}>
                  <div className={lead ? "max-w-[25rem]" : ""}>
                    <h3 className="t-3">{item.name}</h3>
                    <p className="mt-3">{item.text}</p>
                    <p className="mt-3 text-[16px] text-muted-foreground">{facts(copy, item.id)}</p>
                  </div>
                  <BookButton treatment={item.id} describe={item.name}>{copy.book}</BookButton>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
