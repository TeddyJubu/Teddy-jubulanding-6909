import { Eyebrow, Reveal } from "./primitives";
import { PROCESS, FIVERR_URL } from "./content";

export function Process() {
  return (
    <section id="process" className="glow-soft relative overflow-hidden py-[13vh]">
      <div className="relative z-10 mx-auto grid max-w-[1160px] gap-14 px-6 md:grid-cols-2 md:items-start">
        <div className="md:sticky md:top-28">
          <Reveal>
            <Eyebrow>How it works</Eyebrow>
          </Reveal>
          <Reveal delay={90}>
            <h2 className="mt-5 max-w-[420px] text-[clamp(28px,3.6vw,40px)]">
              From messy process to owned workflow
            </h2>
          </Reveal>
          <Reveal delay={170}>
            <p className="mt-5 max-w-[340px] text-[15.5px] leading-[1.55] text-muted">
              You bring the current steps, tools, and awkward exceptions. I turn them into a
              scoped build we can test, review, and hand over.
            </p>
          </Reveal>
          <Reveal delay={240}>
            <a
              href={FIVERR_URL}
              target="_blank"
              rel="noreferrer noopener"
              className="mt-8 inline-flex h-11 items-center rounded-full bg-white px-6 text-[14px] font-medium text-black transition-shadow duration-300 hover:shadow-[0_0_40px_-6px_rgba(196,166,255,0.8)]"
            >
              Send me the workflow
            </a>
          </Reveal>
        </div>

        <div className="relative">
          <span className="absolute left-[19px] top-3 h-[calc(100%-40px)] w-px bg-gradient-to-b from-[#7c4dff] via-white/12 to-transparent" />
          {PROCESS.map((p, i) => (
            <Reveal key={p.step} delay={i * 100}>
              <div className="relative flex gap-6 pb-9">
                <span className="relative z-10 flex size-10 shrink-0 items-center justify-center rounded-full border border-line bg-black font-mono text-[11px] text-blue-soft">
                  {p.step}
                </span>
                <div className="pt-2">
                  <p className="text-[16px] text-white">{p.title}</p>
                  <p className="mt-2 max-w-[380px] text-[14px] leading-[1.55] text-white/55">
                    {p.desc}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
