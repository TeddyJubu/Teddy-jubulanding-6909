import { Reveal, SectionHead } from "./primitives";
import { Starfield } from "./starfield";
import { SERVICES } from "./content";

export function Services() {
  const [feature, ...rest] = SERVICES;

  return (
    <section id="services" className="glow-soft relative overflow-hidden py-[13vh]">
      <Starfield density={0.0001} />
      <div className="relative z-10 mx-auto max-w-[1160px] px-6">
        <SectionHead
          eyebrow="Services"
          title="Five ways the studio removes manual work"
          subtitle="Each build is scoped to one workflow, connected to your stack, and handed over documented."
        />

        <div className="mt-14 grid gap-4 md:grid-cols-2">
          <Reveal className="md:col-span-2">
            <div className="card-surface relative overflow-hidden rounded-2xl p-7 sm:p-9">
              <div
                aria-hidden
                className="pointer-events-none absolute -right-24 -top-24 size-[320px] rounded-full opacity-40"
                style={{
                  background:
                    "radial-gradient(closest-side, rgba(124,77,255,0.5), transparent 70%)",
                }}
              />
              <div className="relative grid gap-6 md:grid-cols-[1fr_260px] md:items-end">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-white/35">
                    01 — core
                  </p>
                  <h3 className="mt-4 max-w-[520px] text-[clamp(24px,3vw,34px)] text-white">
                    {feature.title}
                  </h3>
                  <p className="mt-4 max-w-[460px] text-[15px] leading-[1.55] text-muted">
                    {feature.desc}
                  </p>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {feature.tags.map((t) => (
                      <span
                        key={t}
                        className="rounded-full border border-line bg-white/[0.04] px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-white/60"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="rounded-xl border border-white/[0.08] bg-black/40 p-4 font-mono text-[10.5px] leading-[1.9] text-white/45">
                  <p className="text-white/70">agent.run()</p>
                  <p>→ context: 14 records</p>
                  <p>→ draft: ready</p>
                  <p>→ review: approved</p>
                  <p className="text-blue-soft">→ status: done · 6.0s</p>
                </div>
              </div>
            </div>
          </Reveal>

          {rest.map((s, i) => (
            <Reveal key={s.title} delay={i * 90}>
              <div className="card-surface h-full rounded-2xl p-6">
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-white/30">
                  {String(i + 2).padStart(2, "0")}
                </p>
                <h3 className="mt-4 text-[18px] text-white">{s.title}</h3>
                <p className="mt-2.5 text-[14px] leading-[1.55] text-white/55">{s.desc}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {s.tags.map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-line bg-white/[0.03] px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-white/45"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
