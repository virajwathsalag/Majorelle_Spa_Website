import Image from "next/image";
import type { Content } from "@/content/types";
import corridor from "@/images/corridor.jpg";
import reception from "@/images/reception.jpg";

export function Spa({ t }: { t: Content }) {
  return (
    <section id="spa" tabIndex={-1} className="section bg-secondary outline-none">
      <div className="wrap grid items-center gap-x-[7vw] gap-y-16 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
        <div className="relative pb-[16%]">
          <div data-parallax className="relative aspect-[1014/1000] w-[80%] overflow-hidden rounded-md">
            <Image src={reception} alt={t.spa.receptionAlt} fill placeholder="blur" sizes="(min-width: 1024px) 42vw, 76vw" quality={72} className="object-cover" />
          </div>
          <div data-parallax className="absolute end-0 bottom-0 aspect-[4/5] w-[40%] overflow-hidden rounded-md outline-[clamp(8px,0.9vw,14px)] outline-secondary">
            <Image src={corridor} alt={t.spa.corridorAlt} fill placeholder="blur" sizes="(min-width: 1024px) 21vw, 38vw" quality={72} className="object-cover" />
          </div>
        </div>
        <div>
          <h2 data-lines className="t-2">{t.spa.title}</h2>
          <div data-reveal className="mt-8 grid max-w-[34rem] gap-5">
            {t.spa.text.map((p) => <p key={p}>{p}</p>)}
          </div>
        </div>
      </div>
    </section>
  );
}
