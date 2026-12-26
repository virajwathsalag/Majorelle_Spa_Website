import Image from "next/image";
import type { Content } from "@/content/types";
import brass from "@/images/brass.jpg";
import hammam from "@/images/hammam.jpg";
import lights from "@/images/hammam-stars.jpg";
import towel from "@/images/towel.jpg";
import { BookButton } from "../book-button";
import { TilePattern } from "../icons";

const details = [
  { src: lights, position: "50% 0%" },
  { src: brass, position: "50% 78%" },
  { src: towel, position: "60% 50%" },
];

export function Bath({ t }: { t: Content }) {
  return (
    <section id="moroccan-bath" className="relative">
      <TilePattern className="absolute inset-x-0 top-0 h-[70vh] w-full text-primary opacity-[0.13] mask-b-from-0%" />
      <div className="wrap section relative grid gap-x-[8vw] lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <div className="lg:order-2 lg:pb-[8vh]">
          <h2 data-lines className="t-2">{t.bath.title}</h2>
          <p data-reveal className="t-lead mt-5">{t.bath.intro}</p>
          <div className="arch relative mt-12 aspect-[3/4] w-full lg:hidden">
            <Image src={hammam} alt={t.bath.alt} fill placeholder="blur" sizes="92vw" quality={72} className="object-cover" />
          </div>
          <ol className="mt-4 lg:mt-[10vh]">
            {t.bath.steps.map((s, i) => (
              <li key={s.title} data-step className="grid items-end gap-x-8 gap-y-6 border-b py-12 sm:grid-cols-[minmax(0,1fr)_minmax(0,38%)] lg:min-h-[58vh] lg:content-center lg:py-10 [&:last-child]:border-0">
                <div className="max-sm:order-2">
                  <h3 className="t-3">{s.title}</h3>
                  <p className="mt-4 max-w-[34ch]">{s.text}</p>
                </div>
                <div className="relative aspect-[4/5] overflow-hidden rounded-md max-sm:aspect-[3/2]">
                  <Image src={details[i].src} alt={s.alt} fill placeholder="blur" sizes="(min-width: 1024px) 18vw, (min-width: 640px) 36vw, 92vw" className="object-cover" style={{ objectPosition: details[i].position }} />
                </div>
              </li>
            ))}
          </ol>
          <BookButton treatment="bath" size="lg" className="mt-6">{t.bath.book}</BookButton>
        </div>
        <div className="max-lg:hidden">
          <div className="sticky top-[calc(50svh-min(41svh,27vw)+30px)]">
            <div data-parallax className="arch relative mx-auto h-[min(82svh,54vw)] w-full max-w-[calc(min(82svh,54vw)*0.74)]">
              <Image src={hammam} alt={t.bath.alt} fill placeholder="blur" sizes="42vw" quality={72} className="object-cover" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
