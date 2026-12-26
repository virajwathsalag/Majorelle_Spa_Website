import { getImageProps } from "next/image";
import Image from "next/image";
import type { CSSProperties } from "react";
import { site } from "@/content/site";
import type { Content } from "@/content/types";
import wide from "@/images/hero.jpg";
import tall from "@/images/hero-portrait.jpg";
import logo from "@/images/logo.jpg";

const delay = (s: number) => ({ "--d": `${s}s` }) as CSSProperties;

export function Hero({ t }: { t: Content }) {
  const common = { alt: t.hero.alt, quality: 80, sizes: "100vw" } as const;
  const { props: desktop } = getImageProps({ ...common, src: wide });
  const { props: phone } = getImageProps({ ...common, src: tall, sizes: "110vw", quality: 72 });

  return (
    <>
      <div className="arrival fixed inset-0 z-[60] grid place-items-center bg-background" aria-hidden>
        <Image src={logo} alt="" width={230} height={230} loading="eager" fetchPriority="high" quality={80} className="mix-blend-multiply" />
      </div>
      <section id="top" tabIndex={-1} className="relative h-svh min-h-[560px] overflow-hidden text-background outline-none">
        <div data-hero-frame className="absolute inset-0 overflow-hidden bg-walnut">
          <picture>
            <source media="(max-aspect-ratio: 1/1)" srcSet={phone.srcSet} sizes={phone.sizes} />
            <img
              {...desktop}
              alt={t.hero.alt}
              loading="eager"
              fetchPriority="high"
              className="hero-photo size-full object-cover object-[50%_42%] [@media(max-aspect-ratio:1/1)]:object-[50%_60%]"
            />
          </picture>
          <div className="hero-shade absolute inset-0" />
          <div data-hero-text className="wrap absolute inset-x-0 bottom-0 pb-[clamp(24px,3vw,44px)]">
            <h1 lang="en" dir="ltr" className="wordmark hero-in rtl:text-right" style={delay(0.95)}>
              {site.name}
            </h1>
            <div className="hero-in mt-6 flex flex-wrap items-baseline justify-between gap-x-10 gap-y-1 md:mt-[2.4vw]" style={delay(1.1)}>
              <p className="t-lead">{t.hero.tagline}</p>
              <p className="max-md:max-w-[34ch] max-md:text-[16px]">{t.hero.intro}</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
