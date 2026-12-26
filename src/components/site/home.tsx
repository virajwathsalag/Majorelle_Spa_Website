import type { TreatmentId } from "@/content/site";
import type { Content } from "@/content/types";
import { businessJsonLd } from "@/lib/metadata";
import { Booking } from "./booking";
import { Header } from "./header";
import { Motion } from "./motion";
import { Bath } from "./sections/bath";
import { FindUs } from "./sections/find-us";
import { Footer } from "./sections/footer";
import { Gallery } from "./sections/gallery";
import { Hero } from "./sections/hero";
import { Rooms } from "./sections/rooms";
import { Spa } from "./sections/spa";
import { Treatments } from "./sections/treatments";
import { Trust } from "./sections/trust";
import { Welcome } from "./sections/welcome";

export function Home({ t }: { t: Content }) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(businessJsonLd(t)).replace(/</g, "\\u003c") }}
      />
      <Header nav={t.nav} other={t.otherLanguage} dir={t.dir} />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero t={t} />
        <Welcome t={t} />
        <Spa t={t} />
        <Bath t={t} />
        <Treatments t={t} />
        <Rooms t={t} />
        <Gallery t={t} />
        <Trust t={t} />
        <FindUs t={t} />
        <Booking
          t={t.booking}
          locale={t.locale}
          names={Object.fromEntries(t.treatments.items.map((i) => [i.id, i.name])) as Record<TreatmentId, string>}
        />
      </main>
      <Footer t={t} />
      <Motion />
    </>
  );
}
