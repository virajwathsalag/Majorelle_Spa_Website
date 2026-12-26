import Image from "next/image";
import type { CSSProperties } from "react";
import type { Content } from "@/content/types";
import face from "@/images/face.jpg";

const Words = ({ text, from = 0 }: { text: string; from?: number }) =>
  text.split(" ").map((w, i) => (
    <span key={i}>
      <span data-word className="inline-block" style={{ "--i": from + i } as CSSProperties}>{w}</span>{" "}
    </span>
  ));

export function Welcome({ t }: { t: Content }) {
  return (
    <section className="section wrap">
      <h2 data-statement className="t-1 max-w-[13.5em]">
        <Words text={t.welcome.before} />
        <span data-window className="relative inline-block h-[0.74em] w-[1.75em] overflow-hidden rounded-full align-[-0.06em]">
          <Image src={face} alt="" fill placeholder="blur" sizes="(min-width: 768px) 240px, 90px" className="object-cover object-[50%_40%]" />
        </span>{" "}
        <Words text={t.welcome.after} from={t.welcome.before.split(" ").length} />
      </h2>
      <div data-reveal className="mt-[clamp(40px,5vw,80px)] ms-auto grid max-w-[34rem] justify-items-start gap-7 md:me-[8%]">
        <p className="t-lead">{t.welcome.text}</p>
        <a href="#treatments" className="link py-1 font-medium">{t.welcome.link}</a>
      </div>
    </section>
  );
}
