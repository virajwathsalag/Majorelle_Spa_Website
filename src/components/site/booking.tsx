"use client";

import { CalendarIcon } from "lucide-react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { toggleVariants } from "@/components/ui/toggle";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { site, type TreatmentId } from "@/content/site";
import type { Content, Locale } from "@/content/types";
import rest from "@/images/rest.jpg";
import { BOOK_EVENT, whatsappUrl } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";
import { WhatsAppIcon } from "./icons";

const DayCalendar = dynamic(() => import("./day-calendar"), { loading: () => <div className="h-[372px] w-[308px]" /> });

const treatmentIds: TreatmentId[] = ["bath", "massage", "jacuzzi"];
const sameDay = (a?: Date, b?: Date) => !!a && !!b && a.toDateString() === b.toDateString();
const inDays = (n: number) => {
  const d = new Date();
  d.setHours(12, 0, 0, 0);
  d.setDate(d.getDate() + n);
  return d;
};

export function Booking({ t, names, locale }: { t: Content["booking"]; names: Record<TreatmentId, string>; locale: Locale }) {
  const [treatment, setTreatment] = useState<TreatmentId | "">("");
  const [people, setPeople] = useState("");
  const [day, setDay] = useState<Date>();
  const [quick, setQuick] = useState<"today" | "tomorrow" | "">("");
  const [time, setTime] = useState("");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const choose = (e: Event) => setTreatment((e as CustomEvent<TreatmentId>).detail);
    window.addEventListener(BOOK_EVENT, choose);
    return () => window.removeEventListener(BOOK_EVENT, choose);
  }, []);

  const tag = locale === "ar" ? "ar-AE" : "en-GB";
  const format = (d: Date, o: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat(tag, o).format(d);

  const message = t.message
    .replace("{treatment}", t.treatmentPhrases[treatment || "any"])
    .replace("{people}", people ? t.peoplePhrase.replace("{people}", t.peopleNames[Number(people)]) : "")
    .replace("{day}", day ? t.dayPhrase.replace("{day}", format(day, { weekday: "long", day: "numeric", month: "long" })) : "")
    .replace("{time}", t.timeOptions.find((o) => o.id === time)?.phrase ?? "");

  const pickQuick = (id: "today" | "tomorrow") => {
    const off = quick === id;
    setQuick(off ? "" : id);
    setDay(off ? undefined : inDays(id === "today" ? 0 : 1));
  };
  const pickDate = (d?: Date) => {
    setDay(d);
    setQuick(sameDay(d, inDays(0)) ? "today" : sameDay(d, inDays(1)) ? "tomorrow" : "");
    setOpen(false);
  };

  return (
    <section id="booking" tabIndex={-1} className="relative isolate overflow-hidden bg-walnut outline-none">
      <div className="relative h-[82vw] sm:h-[60vw] lg:absolute lg:-start-[18vw] lg:top-0 lg:h-[79vw] lg:w-[118vw]">
        <Image src={rest} alt="" fill placeholder="blur" quality={72} sizes="(min-width: 1024px) 118vw, 100vw" className="object-cover object-[50%_20%] rtl:lg:-scale-x-100" />
        <div className="absolute inset-0 bg-linear-to-t from-walnut from-1% via-walnut/50 via-30% to-transparent to-60%" />
      </div>

      <div className="wrap relative lg:pt-(--section)">
        <div className="rounded-xl bg-background p-[clamp(22px,2.8vw,44px)] max-lg:-mt-[16vw] lg:ms-auto lg:w-[min(47%,660px)]">
          <h2 className="t-2 lg:text-[clamp(38px,3.7vw,58px)]!">{t.title}</h2>

          <div className="mt-9 grid gap-7">
            <Field id="b-treatment" label={t.treatment}>
              <ToggleGroup type="single" dir={locale === "ar" ? "rtl" : "ltr"} value={treatment} onValueChange={(v) => setTreatment(v as TreatmentId | "")} aria-labelledby="b-treatment">
                {treatmentIds.map((id) => <ToggleGroupItem key={id} value={id}>{names[id]}</ToggleGroupItem>)}
              </ToggleGroup>
            </Field>

            <Field id="b-people" label={t.people}>
              <ToggleGroup type="single" dir={locale === "ar" ? "rtl" : "ltr"} value={people} onValueChange={setPeople} aria-labelledby="b-people">
                {t.peopleOptions.map((o, i) => <ToggleGroupItem key={o} value={String(i)} aria-label={t.peopleNames[i]} className="min-w-14"><bdi dir="ltr">{o}</bdi></ToggleGroupItem>)}
              </ToggleGroup>
            </Field>

            <Field id="b-day" label={t.day}>
              <div role="group" aria-labelledby="b-day" className="flex flex-wrap gap-2">
                <button type="button" aria-pressed={quick === "today"} onClick={() => pickQuick("today")} className={toggleVariants()}>{t.today}</button>
                <button type="button" aria-pressed={quick === "tomorrow"} onClick={() => pickQuick("tomorrow")} className={toggleVariants()}>{t.tomorrow}</button>
                <Popover open={open} onOpenChange={setOpen}>
                  <PopoverTrigger className={cn(toggleVariants(), "gap-2.5", day && !quick && "border-primary bg-primary text-primary-foreground hover:bg-primary")}>
                    <CalendarIcon className="size-[18px]" strokeWidth={1.5} aria-hidden />
                    {day && !quick ? format(day, { weekday: "short", day: "numeric", month: "short" }) : t.pickDate}
                  </PopoverTrigger>
                  <PopoverContent align="start" collisionPadding={16} data-lenis-prevent>
                    <DayCalendar locale={locale} selected={day} onSelect={pickDate} />
                  </PopoverContent>
                </Popover>
              </div>
            </Field>

            <Field id="b-time" label={t.time}>
              <ToggleGroup type="single" dir={locale === "ar" ? "rtl" : "ltr"} value={time} onValueChange={setTime} aria-labelledby="b-time">
                {t.timeOptions.map((o) => <ToggleGroupItem key={o.id} value={o.id}>{o.label}</ToggleGroupItem>)}
              </ToggleGroup>
            </Field>
          </div>

          <div className="mt-9 rounded-xl rounded-es-none bg-secondary px-5 py-4">
            <p className="text-[16px] text-muted-foreground">{t.preview}</p>
            <p aria-live="polite" className="mt-1 lg:min-h-[3.2em]">{message}</p>
          </div>

          <Button asChild size="lg" className="mt-5 w-full">
            <a href={whatsappUrl(message)} target="_blank" rel="noopener"><WhatsAppIcon />{t.send}</a>
          </Button>
          <p className="mt-5 text-[16px] text-muted-foreground">{t.note}</p>
          <p className="mt-2 text-[16px]">{t.or} <a href={`tel:${site.phone}`} dir="ltr" className="link inline-block py-1 font-medium">{site.phoneLabel}</a></p>
        </div>

        <p aria-hidden lang="en" dir="ltr" className="wordmark mt-[clamp(64px,7vw,112px)] pb-[clamp(28px,3vw,48px)] text-background rtl:text-right">{site.name}</p>
      </div>
    </section>
  );
}

function Field({ id, label, children }: { id: string; label: string; children: React.ReactNode }) {
  return (
    <div>
      <p id={id} className="mb-2.5 font-medium">{label}</p>
      {children}
    </div>
  );
}
