import { Reveal, SectionHead } from "./primitives";
import { Starfield } from "./starfield";
import { OUTCOMES } from "./content";

const SIGNALS = [
  { label: "Run visibility", note: "every step logged" },
  { label: "Failure handling", note: "retry, then flag" },
  { label: "Ownership", note: "yours after handover" },
];

export function Outcomes() {
  return (
    <section className="glow-bottom relative overflow-hidden py-[13vh]">
      <Starfield density={0.00012} />
      <div className="relative z-10 mx-auto max-w-[1160px] px-6">
        <SectionHead
          eyebrow="Outcomes"
          title="What changes once the system is running"
          subtitle="Less manual repetition, one connected layer, and faster response on the work that earns money."
        />

        <div className="mt-14 grid gap-4 md:grid-cols-3">
          {OUTCOMES.map((o, i) => (
            <Reveal key={o.label} delay={i * 100}>
              <div className="card-surface h-full rounded-2xl px-6 py-7">
                <p className="font-display text-[26px] text-white">{o.value}</p>
                <p className="mt-2 font-mono text-[9.5px] uppercase leading-[1.7] tracking-[0.14em] text-white/35">
                  {o.label}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={200}>
          <div className="card-surface mt-4 rounded-2xl p-6">
            {SIGNALS.map((s) => (
              <div
                key={s.label}
                className="flex items-center justify-between border-t border-line py-4 first:border-t-0 first:pt-0"
              >
                <span className="flex items-center gap-2.5 text-[14px] text-white">
                  <span className="size-[5px] rounded-full bg-blue-soft" />
                  {s.label}
                </span>
                <span className="font-mono text-[11.5px] text-white/45">{s.note}</span>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
