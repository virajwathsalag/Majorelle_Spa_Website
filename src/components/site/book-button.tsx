"use client";

import { Button } from "@/components/ui/button";
import type { TreatmentId } from "@/content/site";
import { BOOK_EVENT } from "@/lib/whatsapp";

type Props = React.ComponentProps<typeof Button> & { treatment: TreatmentId; describe?: string };

/** Goes to the booking form with this treatment already chosen. */
export function BookButton({ treatment, describe, children, ...props }: Props) {
  return (
    <Button asChild {...props}>
      <a href="#booking" onClick={() => window.dispatchEvent(new CustomEvent(BOOK_EVENT, { detail: treatment }))}>
        {children}
        {describe && <span className="sr-only">: {describe}</span>}
      </a>
    </Button>
  );
}
