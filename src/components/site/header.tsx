"use client";

import { MenuIcon, PhoneIcon } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetClose, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { site } from "@/content/site";
import type { Content } from "@/content/types";
import { cn } from "@/lib/utils";
import { WhatsAppIcon } from "./icons";
import { whatsappUrl } from "@/lib/whatsapp";

type Props = { nav: Content["nav"]; other: Content["otherLanguage"]; dir: Content["dir"] };

export function Header({ nav, other, dir }: Props) {
  const [solid, setSolid] = useState(false);
  const [booking, setBooking] = useState(false);

  useEffect(() => {
    const hero = document.getElementById("top");
    const form = document.getElementById("booking");
    if (!hero || !form) return;
    // Small screens: turn solid just before the wordmark slides under the menu.
    // Large screens: the wordmark has faded by then, so wait for the photo to leave.
    const small = matchMedia("(max-width: 1023px)").matches;
    const edge = (small && hero.querySelector("h1")) || hero;
    const past = new IntersectionObserver(
      ([e]) => setSolid(small ? e.boundingClientRect.top < 77 : !e.isIntersecting),
      { rootMargin: "-76px 0px 0px", threshold: small ? [0, 1] : 0 },
    );
    const near = new IntersectionObserver(([e]) => setBooking(e.isIntersecting || e.boundingClientRect.top < 0), { rootMargin: "0px 0px -30%" });
    past.observe(edge);
    near.observe(form);
    return () => { past.disconnect(); near.disconnect(); };
  }, []);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-40 transition-[background-color,color,box-shadow] duration-500 ease-calm",
          solid ? "bg-background/95 text-foreground shadow-[0_1px_0_var(--border)] backdrop-blur-md" : "text-background",
        )}
      >
        <div className="wrap grid h-[72px] grid-cols-[1fr_auto_1fr] items-center gap-4">
          <nav aria-label={nav.label} className="hidden gap-7 lg:flex xl:gap-9">
            {nav.items.map((i) => (
              <a key={i.href} href={i.href} className="py-3 whitespace-nowrap">
                <span className="link-hover">{i.label}</span>
              </a>
            ))}
          </nav>

          <Sheet>
            <SheetTrigger className="-ms-2 flex h-11 w-fit items-center gap-2.5 px-2 lg:hidden">
              <MenuIcon strokeWidth={1.5} className="size-6" aria-hidden />
              {nav.menu}
            </SheetTrigger>
            <SheetContent
              side={dir === "rtl" ? "right" : "left"}
              dir={dir}
              data-lenis-prevent
              aria-describedby={undefined}
              closeLabel={nav.close}
              className="w-full! max-w-none! gap-0 border-0! bg-background p-(--gutter) duration-500"
            >
              <SheetTitle className="sr-only">{nav.menu}</SheetTitle>
              <span className="logo-mark w-14 text-primary" aria-hidden />
              <nav aria-label={nav.menu} className="mt-14 grid gap-1">
                {nav.items.map((i) => (
                  <SheetClose asChild key={i.href}>
                    <a href={i.href} className="font-heading border-b py-4 text-[38px] leading-tight">{i.label}</a>
                  </SheetClose>
                ))}
              </nav>
              <div className="mt-auto flex flex-wrap items-center gap-3 pt-10">
                <SheetClose asChild>
                  <Button asChild size="lg" className="flex-1"><a href="#booking">{nav.book}</a></Button>
                </SheetClose>
                <Button asChild size="lg" variant="outline"><a href={other.href} lang={other.lang}>{other.label}</a></Button>
              </div>
            </SheetContent>
          </Sheet>

          <a href="#top" aria-label={nav.home} className="p-2"><span className="logo-mark w-[54px]" /></a>

          <div className="flex items-center justify-end gap-3 lg:gap-6">
            <a href={other.href} lang={other.lang} hrefLang={other.lang} aria-label={`${other.short}, ${other.label}`} className="flex h-11 items-center px-2">
              <span className="link-hover">{other.short}</span>
            </a>
            <Button asChild variant={solid ? "default" : "light"} className="max-lg:hidden">
              <a href="#booking">{nav.book}</a>
            </Button>
          </div>
        </div>
      </header>

      <div
        inert={!solid || booking}
        className={cn(
          "fixed inset-x-0 bottom-0 z-30 flex gap-2.5 bg-linear-to-t from-walnut/45 to-transparent px-(--gutter) pt-8 pb-[max(16px,env(safe-area-inset-bottom))] transition-[translate,opacity] duration-500 ease-calm lg:hidden",
          (!solid || booking) && "translate-y-full opacity-0",
        )}
      >
        <Button asChild variant="light" size="lg" className="flex-1">
          <a href={whatsappUrl()} target="_blank" rel="noopener"><WhatsAppIcon />{nav.whatsapp}</a>
        </Button>
        <Button asChild size="lg" className="px-6">
          <a href={`tel:${site.phone}`}><PhoneIcon strokeWidth={1.5} aria-hidden />{nav.call}</a>
        </Button>
      </div>
    </>
  );
}
