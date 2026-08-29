import { useEffect, useRef } from "react";
import { ConstellationField } from "@designcodeio/threeui/components/ConstellationField";
import "@designcodeio/threeui/style.css";
import { Starfield } from "./starfield";
import { LiveClock } from "./primitives";
import { BRAND, FIVERR_URL } from "./content";

export function Hero() {
  const constellationRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const frame = constellationRef.current?.querySelector("iframe");
    if (frame) frame.tabIndex = -1;
  }, []);

  return (
    <section id="top" className="glow-bottom relative min-h-[100svh] overflow-hidden">
      <div
        ref={constellationRef}
        aria-hidden
        className="hero-constellation pointer-events-none absolute inset-0 z-[1]"
      >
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
          <div className="hero-copy mb-8 flex max-w-[680px] flex-col items-center gap-4 text-center sm:mb-10 sm:ml-auto sm:items-end sm:text-right">
            <h1 className="max-w-[660px] text-[clamp(30px,4.4vw,58px)] font-normal leading-[0.98] text-white">
              {BRAND.tagline}
            </h1>
            <p className="max-w-[430px] text-[14px] leading-[1.55] text-muted">
              Practical agents and automations for research, support, reporting, and lead work.
            </p>
            <a
              href={FIVERR_URL}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex h-11 items-center rounded-full bg-white px-6 text-[14px] font-medium text-black transition-shadow duration-300 hover:shadow-[0_0_40px_-6px_rgba(196,166,255,0.8)]"
            >
              Send me your workflow
            </a>
          </div>
          <div
            aria-hidden
            className="wordmark w-full text-center leading-[0.8]"
            style={{ fontSize: "clamp(52px, 13.2vw, 196px)" }}
          >
            {BRAND.wordmark}
          </div>
        </div>
      </div>
    </section>
  );
}
