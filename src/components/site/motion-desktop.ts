import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

gsap.registerPlugin(ScrollTrigger, SplitText);

/** Scroll-linked movement for large screens. Returns a clean-up function. */
export function startDesktopMotion() {
  const all = (q: string) => gsap.utils.toArray<HTMLElement>(q);

  const lenis = new Lenis({ anchors: true, lerp: 0.12 });
  const tick = (time: number) => lenis.raf(time * 1000);
  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add(tick);
  gsap.ticker.lagSmoothing(0);

  const ctx = gsap.context(() => {
    // The opening photo settles into a frame as you leave it.
    gsap.timeline({ scrollTrigger: { trigger: "#top", start: "top top", end: "bottom top", scrub: true } })
      .fromTo("[data-hero-frame]", { clipPath: "inset(0% 0% 0% 0% round 0px)" }, { clipPath: "inset(0% 3.4% 6% 3.4% round 10px)", ease: "none", duration: 1 }, 0)
      .to("[data-hero-text]", { autoAlpha: 0, duration: 0.28, ease: "none" }, 0.24);

    // Titles rise line by line, once.
    all("[data-lines]").forEach((el) => {
      SplitText.create(el, {
        type: "lines",
        autoSplit: true,
        onSplit: (self) =>
          gsap.from(self.lines, { y: 24, autoAlpha: 0, duration: 0.9, ease: "power3.out", stagger: 0.08, scrollTrigger: { trigger: el, start: "top 86%", once: true } }),
      });
    });

    // The welcome sentence fills in as it is read; its window opens.
    gsap.timeline({ scrollTrigger: { trigger: "[data-statement]", start: "top 82%", end: "bottom 52%", scrub: 0.6 } })
      .from("[data-word]", { opacity: 0.55, stagger: 0.12, ease: "none" }, 0)
      .fromTo("[data-window]", { clipPath: "inset(0% 32% 0% 32% round 99px)" }, { clipPath: "inset(0% 0% 0% 0% round 99px)", ease: "power1.out", duration: 1 }, 0.1);

    // Photos drift a little inside their frames.
    all("[data-parallax]").forEach((el) => {
      gsap.fromTo(el.querySelector("img"), { scale: 1.1, yPercent: -3.5 }, { scale: 1.1, yPercent: 3.5, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } });
    });

    // The bath step being read is the clear one. The others stay readable.
    all("[data-step]").forEach((el) => {
      gsap.timeline({ scrollTrigger: { trigger: el, start: "top 78%", end: "bottom 22%", scrub: true } })
        .fromTo(el, { opacity: 0.66 }, { opacity: 1, duration: 0.3, ease: "none" })
        .to(el, { opacity: 0.66, duration: 0.3, ease: "none" }, 0.7);
    });

    // The gallery moves sideways with the page, in reading direction.
    const track = document.querySelector<HTMLElement>("[data-drift-track]");
    if (track) {
      const dir = document.documentElement.dir === "rtl" ? 1 : -1;
      gsap.to(track, {
        x: () => dir * Math.max(0, track.scrollWidth - document.documentElement.clientWidth),
        ease: "none",
        scrollTrigger: { trigger: track, start: "top 72%", end: "bottom 45%", scrub: 0.4, invalidateOnRefresh: true },
      });
    }
  });

  return () => {
    ctx.revert();
    gsap.ticker.remove(tick);
    lenis.destroy();
  };
}
