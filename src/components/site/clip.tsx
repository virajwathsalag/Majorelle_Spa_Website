"use client";

import { PauseIcon, PlayIcon } from "lucide-react";
import Image, { type StaticImageData } from "next/image";
import { useEffect, useRef, useState } from "react";

type Props = { src: string; poster: StaticImageData; label: string; play: string; pause: string };

/** Silent looping clip. Loads and plays only while on screen, and never by
 *  itself when the visitor has asked for reduced motion. */
export function Clip({ src, poster, label, play, pause }: Props) {
  const ref = useRef<HTMLVideoElement>(null);
  const stopped = useRef(false);
  const [playing, setPlaying] = useState(false);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    stopped.current = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting && !stopped.current) v.play().catch(() => {});
        else v.pause();
      },
      { threshold: 0.35 },
    );
    io.observe(v);
    return () => io.disconnect();
  }, []);

  const toggle = () => {
    const v = ref.current;
    if (!v) return;
    stopped.current = !v.paused;
    if (v.paused) v.play().catch(() => {});
    else v.pause();
  };

  return (
    <>
      <Image src={poster} alt="" fill placeholder="blur" sizes="(min-width: 1024px) 31vw, 78vw" className="object-cover" />
      <video
        ref={ref}
        src={src}
        aria-label={label}
        muted
        loop
        playsInline
        preload="none"
        onPlay={() => setPlaying(true)}
        onPlaying={() => setStarted(true)}
        onPause={() => setPlaying(false)}
        className={`absolute inset-0 size-full object-cover transition-opacity duration-500 ${started ? "" : "opacity-0"}`}
      />
      <button
        type="button"
        onClick={toggle}
        aria-label={`${playing ? pause : play}: ${label}`}
        className="absolute end-3 bottom-3 grid size-11 place-items-center rounded-full bg-background/90 text-foreground transition-colors hover:bg-background"
      >
        {playing ? <PauseIcon className="size-4" strokeWidth={1.5} /> : <PlayIcon className="size-4" strokeWidth={1.5} />}
      </button>
    </>
  );
}
