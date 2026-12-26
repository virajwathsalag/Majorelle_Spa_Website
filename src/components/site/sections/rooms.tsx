import Image from "next/image";
import type { CSSProperties } from "react";
import type { Content } from "@/content/types";
import room from "@/images/star-room.jpg";

/** Fixed pseudo-random sky, so server and browser draw the same lights. */
const stars = (() => {
  let s = 11;
  const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
  return Array.from({ length: 150 }, (_, i) => {
    const fall = r() ** 1.7;
    return { x: +(r() * 1000).toFixed(1), y: +(fall * 620).toFixed(1), r: +(0.5 + r() ** 3 * 1.5).toFixed(2), o: +((0.4 + r() * 0.6) * (1 - fall * 0.65)).toFixed(2), blink: i % 8 === 0, t: +(3 + r() * 3).toFixed(1), w: +(r() * -6).toFixed(1) };
  });
})();

export function Rooms({ t }: { t: Content }) {
  return (
    <section id="rooms" tabIndex={-1} className="relative overflow-hidden bg-walnut text-background outline-none">
      <svg viewBox="0 0 1000 620" preserveAspectRatio="xMidYMin slice" className="absolute inset-0 size-full rtl:-scale-x-100" aria-hidden>
        {stars.map((p, i) => (
          <circle key={i} cx={p.x} cy={p.y} r={p.r} opacity={p.o} fill={i % 5 ? "#f7ece0" : "#f2c083"} className={p.blink ? "twinkle" : undefined} style={p.blink ? ({ "--t": `${p.t}s`, "--w": `${p.w}s` } as CSSProperties) : undefined} />
        ))}
      </svg>
      <div className="relative grid lg:min-h-[min(100svh,980px)] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.12fr)]">
        <div className="section ps-(--gutter) pe-(--gutter) lg:self-end xl:ps-[max(var(--gutter),calc((100vw-1520px)/2+var(--gutter)))]">
          <h2 data-lines className="t-1">{t.rooms.title}</h2>
          <p data-reveal className="t-lead mt-8 max-w-[31em]">{t.rooms.text}</p>
          <ul data-reveal className="mt-10 max-w-[31em] border-t border-background/25">
            {t.rooms.facts.map((f) => <li key={f} className="border-b border-background/25 py-4">{f}</li>)}
          </ul>
        </div>
        <div className="relative min-h-[118vw] mask-t-from-88% sm:min-h-[90vw] lg:min-h-0 lg:mask-t-from-100% ltr:lg:mask-l-from-72% rtl:lg:mask-r-from-72%">
          <Image src={room} alt={t.rooms.alt} fill placeholder="blur" quality={72} sizes="(min-width: 1024px) 54vw, 100vw" className="object-cover" />
        </div>
      </div>
    </section>
  );
}
