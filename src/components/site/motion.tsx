"use client";

import { useEffect } from "react";

/** Light scroll reveals for every device, using only the browser's own tools.
 *  Large screens also load motion-desktop.ts (GSAP and Lenis) once idle.
 *  Without JavaScript, or with reduced motion, everything is simply in place. */
export function Motion() {
  useEffect(() => {
    const off: (() => void)[] = [];

    // Keep keyboard focus in step with in-page links.
    const follow = (e: MouseEvent) => {
      const link = (e.target as Element).closest?.<HTMLAnchorElement>('a[href^="#"]');
      const target = link && document.getElementById(link.hash.slice(1));
      if (target) requestAnimationFrame(() => target.focus({ preventScroll: true }));
    };
    document.addEventListener("click", follow);
    off.push(() => document.removeEventListener("click", follow));

    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return () => off.forEach((f) => f());

    // Stars only twinkle while the room is on screen.
    const rooms = document.getElementById("rooms");
    const sky = new IntersectionObserver(([e]) => rooms?.classList.toggle("lit", e.isIntersecting));
    if (rooms) sky.observe(rooms);
    off.push(() => sky.disconnect());

    const large = matchMedia("(min-width: 1024px)").matches;
    const targets = document.querySelectorAll(large ? "[data-reveal]" : "[data-reveal], [data-lines], [data-statement]");
    const reveal = new IntersectionObserver(
      (entries) => {
        entries.filter((e) => e.isIntersecting).forEach((e, i) => {
          (e.target as HTMLElement).style.transitionDelay = `${i * 90}ms`;
          e.target.classList.remove("waiting");
          reveal.unobserve(e.target);
        });
      },
      { rootMargin: "0px 0px -10%" },
    );
    const placed = new IntersectionObserver((entries) => {
      // First report only: hide what is still below the screen, then watch it.
      entries.forEach((e) => {
        if (e.boundingClientRect.top > innerHeight) {
          e.target.classList.add("waiting");
          reveal.observe(e.target);
        }
      });
      placed.disconnect();
    });
    targets.forEach((el) => placed.observe(el));
    off.push(() => { placed.disconnect(); reveal.disconnect(); });

    if (large) {
      let live = true;
      const start = () =>
        import("./motion-desktop").then(({ startDesktopMotion }) => {
          if (live) off.push(startDesktopMotion());
        });
      const idle = window.requestIdleCallback?.(start, { timeout: 1200 }) ?? window.setTimeout(start, 300);
      off.push(() => { live = false; window.cancelIdleCallback?.(idle); });
    }
    return () => off.forEach((f) => f());
  }, []);

  return null;
}
