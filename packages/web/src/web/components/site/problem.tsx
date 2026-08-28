import { Eyebrow, Reveal } from "./primitives";
import { Starfield } from "./starfield";
import { PROBLEMS } from "./content";

export function Problem() {
  return (
    <section className="glow-soft relative overflow-hidden py-[13vh]">
      <Starfield density={0.00012} />
      <div className="relative z-10 mx-auto grid max-w-[1160px] gap-14 px-6 md:grid-cols-[0.85fr_1fr] md:items-start">
        <div className="md:sticky md:top-28">
          <Reveal>
            <Eyebrow>The problem</Eyebrow>
          </Reveal>
          <Reveal delay={90}>
            <h2 className="mt-5 max-w-[400px] text-[clamp(28px,3.6vw,40px)]">
              The work repeats. The systems don’t connect.
            </h2>
          </Reveal>
          <Reveal delay={170}>
            <p className="mt-5 max-w-[340px] text-[15.5px] leading-[1.55] text-muted">
              Most teams aren’t short on tools. They’re short on a layer that ties the tools
              together and does the boring part on its own.
            </p>
          </Reveal>
        </div>

        <div>
          {PROBLEMS.map((p, i) => (
            <Reveal key={p} delay={i * 70}>
              <div className="flex items-baseline gap-5 border-t border-line py-4.5 first:border-t-0">
                <span className="w-6 shrink-0 font-mono text-[11px] text-blue-soft">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <p className="text-[15px] leading-[1.5] text-white/80">{p}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
