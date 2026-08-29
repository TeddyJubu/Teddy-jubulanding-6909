import { ArrowUpRight, Star } from "lucide-react";
import { Reveal, SectionHead } from "./primitives";
import { FIVERR_URL } from "./content";

const TRUST_SIGNALS = [
  { value: "5.0", label: "Fiverr rating" },
  { value: "11", label: "reviews" },
  { value: "Level 2", label: "seller level" },
];

const NEXT_STEPS = [
  "Scope one workflow before anything is built",
  "Review a working version against real data",
  "Publish results only when they are verified",
];

export function Proof() {
  return (
    <section id="proof" className="glow-soft relative overflow-hidden py-[13vh]">
      <div className="relative z-10 mx-auto max-w-[1160px] px-6">
        <SectionHead
          eyebrow="Proof"
          title="Start with a clear record."
          subtitle="No invented case studies. Verified outcomes get added when they exist; for now, the Fiverr profile is the public record."
        />

        <Reveal>
          <div className="card-surface mt-14 overflow-hidden rounded-2xl p-6 sm:p-8">
            <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
              <div className="max-w-[560px]">
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-blue-soft">
                  Platform record
                </p>
                <h3 className="mt-4 text-[clamp(24px,3vw,34px)] text-white">
                  A public profile you can check before you message.
                </h3>
                <p className="mt-4 max-w-[500px] text-[15px] leading-[1.55] text-muted">
                  Projects run through Fiverr, where the rating, reviews, and seller level are
                  visible before a conversation starts.
                </p>
              </div>
              <a
                href={FIVERR_URL}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex h-11 shrink-0 items-center gap-2 rounded-full bg-white px-5 text-[13px] font-medium text-black transition-shadow duration-300 hover:shadow-[0_0_40px_-6px_rgba(196,166,255,0.8)]"
              >
                View Fiverr profile
                <ArrowUpRight className="size-4" />
              </a>
            </div>

            <div className="mt-8 grid gap-3 border-t border-line pt-8 sm:grid-cols-3">
              {TRUST_SIGNALS.map((signal) => (
                <div
                  key={signal.label}
                  className="rounded-xl border border-white/[0.07] bg-white/[0.02] px-4 py-4"
                >
                  <p className="font-display text-[26px] text-white">{signal.value}</p>
                  <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.14em] text-white/55">
                    {signal.label}
                  </p>
                  {signal.label === "Fiverr rating" ? (
                    <Star className="mt-3 size-3.5 fill-blue-soft text-blue-soft" aria-hidden />
                  ) : null}
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        <div className="mt-4 grid gap-4 md:grid-cols-3">
          {NEXT_STEPS.map((step, i) => (
            <Reveal key={step} delay={i * 90}>
              <div className="h-full rounded-2xl border border-line bg-white/[0.012] p-6">
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-white/45">
                  {String(i + 1).padStart(2, "0")}
                </p>
                <p className="mt-5 text-[14.5px] leading-[1.5] text-white/80">{step}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
