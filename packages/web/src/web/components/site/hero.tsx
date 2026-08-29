import { ConstellationField } from "@designcodeio/threeui/components/ConstellationField";
import "@designcodeio/threeui/style.css";
import { Starfield } from "./starfield";
import { LiveClock } from "./primitives";
import { BRAND, FIVERR_URL } from "./content";

export function Hero() {
  return (
    <section id="top" className="glow-bottom relative min-h-[100svh] overflow-hidden">
      <div aria-hidden className="hero-constellation pointer-events-none absolute inset-0 z-[1]">
        <ConstellationField
          variant="connectivity-graph"
          mode="light"
          speed={1.0}
          size={0.35}
          length={1.5}
          density={1.0}
          opacity={1.0}
          hue={0}
          saturation={1.0}
          brightness={1.0}
          className="hero-constellation-frame"
        />
      </div>
      <div aria-hidden className="hero-flare-glow pointer-events-none absolute inset-x-0 bottom-0 z-[3]" />
      <Starfield />

      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-[60vh] left-1/2 z-[2] h-[120vh] w-[160vw] -translate-x-1/2 rounded-[50%] opacity-40"
        style={{
          background:
            "radial-gradient(closest-side, rgba(196,166,255,0.22), rgba(90,30,180,0.08) 60%, transparent 72%)",
        }}
      />

      <div className="relative z-20 flex min-h-[100svh] flex-col justify-between px-6 pt-24 sm:px-10">
        <div className="flex flex-col gap-1 pt-2">
          <span className="flex items-center gap-2 text-[12.5px] text-white/85">
            <span className="size-[5px] animate-pulse-dot rounded-full bg-blue-soft" />
            Taking projects
          </span>
          <LiveClock />
        </div>

        <div className="pb-0">
          <div className="mb-4 flex flex-col items-end gap-3 text-right sm:mb-6">
            <p className="font-display text-[clamp(15px,1.5vw,22px)] font-normal text-white/90">
              {BRAND.tagline}
            </p>
            <a
              href={FIVERR_URL}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex h-11 items-center rounded-full bg-white px-6 text-[14px] font-medium text-black transition-shadow duration-300 hover:shadow-[0_0_40px_-6px_rgba(196,166,255,0.8)]"
            >
              Tell me what to automate
            </a>
          </div>
          <h1
            className="wordmark w-full text-center leading-[0.8]"
            style={{ fontSize: "clamp(52px, 13.2vw, 196px)" }}
          >
            {BRAND.wordmark}
          </h1>
        </div>
      </div>
    </section>
  );
}
