import Image, { type StaticImageData } from "next/image";
import type { Content } from "@/content/types";
import bathRoom from "@/images/bath-room.jpg";
import clipJacuzzi from "@/images/clip-jacuzzi.jpg";
import clipWalk from "@/images/clip-walk.jpg";
import entrance from "@/images/entrance.jpg";
import massageRoom from "@/images/massage-room.jpg";
import { cn } from "@/lib/utils";
import { Clip } from "../clip";

type Key = keyof Content["gallery"]["items"];
const frames: { key: Key; size: string; image: StaticImageData; clip?: string }[] = [
  { key: "entrance", size: "w-[70vw] sm:w-[42vw] lg:w-[25vw] aspect-[4/5]", image: entrance },
  { key: "walk", size: "w-[78vw] sm:w-[48vw] lg:w-[31vw] aspect-[4/5]", image: clipWalk, clip: "/video/walk.mp4" },
  { key: "massageRoom", size: "w-[62vw] sm:w-[36vw] lg:w-[21vw] aspect-[3/4]", image: massageRoom },
  { key: "bathRoom", size: "w-[78vw] sm:w-[48vw] lg:w-[31vw] aspect-[4/5]", image: bathRoom },
  { key: "jacuzzi", size: "w-[70vw] sm:w-[42vw] lg:w-[25vw] aspect-[4/5]", image: clipJacuzzi, clip: "/video/jacuzzi.mp4" },
];

export function Gallery({ t }: { t: Content }) {
  return (
    <section data-drift className="section overflow-hidden">
      <div className="wrap mb-[clamp(36px,4.5vw,72px)] flex flex-wrap items-end justify-between gap-x-12 gap-y-4">
        <h2 data-lines className="t-2">{t.gallery.title}</h2>
        <p data-reveal className="t-lead">{t.gallery.text}</p>
      </div>
      <ul
        data-drift-track
        className="flex snap-x snap-proximity scroll-ps-(--gutter) items-end gap-[clamp(12px,1.6vw,26px)] overflow-x-auto px-(--gutter) pb-2 [scrollbar-width:none] lg:w-max lg:overflow-visible"
      >
        {frames.map(({ key, size, image, clip }) => {
          const item = t.gallery.items[key];
          return (
            <li key={key} className="shrink-0 snap-start">
              <figure>
                <div className={cn("relative overflow-hidden rounded-md bg-secondary", size)}>
                  {!clip && <Image src={image} alt={item.alt} fill placeholder="blur" sizes="(min-width: 1024px) 31vw, (min-width: 640px) 48vw, 78vw" quality={72} className="object-cover" />}
                  {clip && <Clip src={clip} poster={image} label={item.alt} play={t.gallery.play} pause={t.gallery.pause} />}
                </div>
                <figcaption className="mt-3 text-[16px] text-muted-foreground">{item.caption}</figcaption>
              </figure>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
