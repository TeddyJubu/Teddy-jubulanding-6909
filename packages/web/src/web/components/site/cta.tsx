import { ArrowUpRight } from "lucide-react";
import { Eyebrow, Reveal } from "./primitives";
import { FIVERR_URL } from "./content";

const CHECKS = [
  "One workflow to scope",
  "Real tools and representative cases",
  "Clear review and documented handover",
];

export function Cta() {
  return (
    <section id="start" className="glow-bottom relative overflow-hidden pt-[13vh]">
      <div className="relative z-10 mx-auto max-w-[1160px] px-6">
        <div className="text-center">
          <Reveal>
            <Eyebrow>Have one workflow in mind?</Eyebrow>
          </Reveal>
          <Reveal delay={90}>
            <h2 className="mx-auto mt-5 max-w-[560px] text-[clamp(30px,4.4vw,48px)]">
              Send the process that keeps stealing time from your team.
            </h2>
          </Reveal>
          <Reveal delay={140}>
            <p className="mx-auto mt-5 max-w-[480px] text-[15px] leading-[1.55] text-muted">
              You do not need a polished brief. Share what starts the work, which tools it crosses,
              and what a correct finish looks like. I’ll work out the sensible first step with you.
            </p>
          </Reveal>
          <Reveal delay={220}>
            <div className="mt-9 flex justify-center">
              <a
                href={FIVERR_URL}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex h-12 items-center gap-2 rounded-full bg-white px-7 text-[15px] font-medium text-black transition-shadow duration-300 hover:shadow-[0_0_44px_-6px_rgba(196,166,255,0.85)]"
              >
                Tell me about the workflow
                <ArrowUpRight className="size-4" />
              </a>
            </div>
          </Reveal>
        </div>

        <Reveal delay={240}>
          <div className="card-surface mt-16 grid gap-4 rounded-t-2xl border-b-0 p-6 sm:p-8 md:grid-cols-3">
            {CHECKS.map((c, i) => (
              <div
                key={c}
                className="rounded-xl border border-white/[0.07] bg-white/[0.02] px-5 py-5"
              >
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-white/30">
                  {String(i + 1).padStart(2, "0")}
                </p>
                <p className="mt-3 text-[14.5px] leading-[1.5] text-white/80">{c}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
