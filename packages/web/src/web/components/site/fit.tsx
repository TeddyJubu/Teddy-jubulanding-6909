import { Check, X } from "lucide-react";
import { Reveal, SectionHead } from "./primitives";
import { Starfield } from "./starfield";
import { FIT } from "./content";

export function Fit() {
  return (
    <section className="glow-soft relative overflow-hidden py-[13vh]">
      <Starfield density={0.0001} />
      <div className="relative z-10 mx-auto max-w-[1160px] px-6">
        <SectionHead
          eyebrow="Best fit"
          title="Who this works for — and who it doesn’t"
          subtitle="Straight answer up front so neither of us wastes a week finding out."
        />

        <div className="mt-14 grid gap-4 md:grid-cols-2">
          <Reveal>
            <div className="card-surface h-full rounded-2xl p-7">
              <p className="font-mono text-[9.5px] uppercase tracking-[0.14em] text-blue-soft">
                Good fit
              </p>
              <ul className="mt-6 space-y-4">
                {FIT.good.map((g) => (
                  <li key={g} className="flex items-start gap-3">
                    <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-[#7c4dff]/20 text-blue-soft">
                      <Check className="size-3" />
                    </span>
                    <span className="text-[14.5px] leading-[1.5] text-white/80">{g}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={110}>
            <div className="h-full rounded-2xl border border-line bg-white/[0.012] p-7">
              <p className="font-mono text-[9.5px] uppercase tracking-[0.14em] text-white/30">
                Not a fit
              </p>
              <ul className="mt-6 space-y-4">
                {FIT.bad.map((b) => (
                  <li key={b} className="flex items-start gap-3">
                    <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-white/[0.06] text-white/40">
                      <X className="size-3" />
                    </span>
                    <span className="text-[14.5px] leading-[1.5] text-white/45">{b}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
