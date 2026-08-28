import { Star } from "lucide-react";
import { Reveal, SectionHead } from "./primitives";
import { Starfield } from "./starfield";
import { FIVERR_URL } from "./content";

const SLOTS = [
  "Add a verified client result here",
  "Add a short client quote here",
  "Add a before / after metric here",
];

export function Proof() {
  return (
    <section id="proof" className="glow-soft relative overflow-hidden py-[13vh]">
      <Starfield density={0.0001} />
      <div className="relative z-10 mx-auto max-w-[1160px] px-6">
        <SectionHead
          eyebrow="Proof"
          title="Real results only — nothing invented"
          subtitle="These slots stay empty until there is a verified client outcome to put in them."
        />

        <div className="mt-14 grid gap-4 md:grid-cols-3">
          {SLOTS.map((s, i) => (
            <Reveal key={s} delay={i * 100}>
              <div className="flex h-full min-h-[168px] flex-col justify-between rounded-2xl border border-dashed border-white/15 bg-white/[0.015] p-6">
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-white/25">
                  slot {String(i + 1).padStart(2, "0")} — empty
                </span>
                <p className="text-[14.5px] leading-[1.5] text-white/40">{s}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={220}>
          <div className="card-surface mt-4 flex flex-wrap items-center justify-between gap-5 rounded-2xl p-6">
            <div>
              <p className="font-mono text-[9.5px] uppercase tracking-[0.14em] text-white/35">
                Where projects run
              </p>
              <p className="mt-2.5 flex flex-wrap items-center gap-2.5 text-[15px] text-white">
                Available through Fiverr
                <span className="flex items-center gap-1 rounded-full border border-line bg-white/[0.04] px-2.5 py-1 font-mono text-[10.5px] text-white/70">
                  <Star className="size-3 fill-blue-soft text-blue-soft" />
                  5.0 rating
                </span>
                <span className="rounded-full border border-line bg-white/[0.04] px-2.5 py-1 font-mono text-[10.5px] text-white/70">
                  11 reviews
                </span>
                <span className="rounded-full border border-line bg-white/[0.04] px-2.5 py-1 font-mono text-[10.5px] text-white/70">
                  Level 2 seller
                </span>
              </p>
            </div>
            <a
              href={FIVERR_URL}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex h-10 items-center rounded-full border border-line bg-white/[0.04] px-5 text-[13px] text-white transition-colors hover:bg-white/[0.09]"
            >
              View profile
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
