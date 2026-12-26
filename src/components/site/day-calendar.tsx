"use client";

import { arSA, enGB } from "react-day-picker/locale";
import { Calendar } from "@/components/ui/calendar";
import type { Locale } from "@/content/types";

export default function DayCalendar({ locale, selected, onSelect }: { locale: Locale; selected?: Date; onSelect: (d?: Date) => void }) {
  const today = new Date();
  return (
    <Calendar
      mode="single"
      autoFocus
      dir={locale === "ar" ? "rtl" : "ltr"}
      locale={locale === "ar" ? arSA : enGB}
      weekStartsOn={1}
      selected={selected}
      onSelect={onSelect}
      defaultMonth={selected ?? today}
      startMonth={today}
      endMonth={new Date(today.getFullYear(), today.getMonth() + 6)}
      disabled={{ before: today }}
      showOutsideDays={false}
    />
  );
}
