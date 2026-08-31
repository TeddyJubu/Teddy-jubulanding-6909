import { useEffect, useRef } from "react";
import { ConstellationField } from "@designcodeio/threeui/components/ConstellationField";
import "@designcodeio/threeui/style.css";
import { Starfield } from "./starfield";
import { Eyebrow, LiveClock } from "./primitives";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import { BRAND, FIVERR_URL, WHATSAPP_URL } from "./content";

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
            Taking scoped workflow projects
          </span>
          <LiveClock />
        </div>

        <div className="pb-0">
          <div className="hero-copy mx-auto mb-8 flex max-w-[700px] flex-col items-center gap-4 text-center sm:mb-10">
            <Eyebrow>For ecommerce &amp; agency operations teams</Eyebrow>
            <h1 className="max-w-[660px] text-[clamp(26px,3.1vw,44px)] font-normal leading-[1.02] text-white">
              {BRAND.tagline}
            </h1>
            <p className="max-w-[560px] text-[15px] leading-[1.55] text-white/65 sm:text-[16px]">
              The One-Workflow Build turns a manual support, reporting, intake, or admin process
              into a working system — connected to your tools, tested with you, and documented for
              handover.
            </p>
            <div className="mt-2 flex flex-col items-center gap-3 sm:flex-row">
              <a
                href={FIVERR_URL}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex h-11 items-center gap-2 rounded-full bg-white px-6 text-[14px] font-medium text-black transition-shadow duration-300 hover:shadow-[0_0_40px_-6px_rgba(196,166,255,0.8)]"
              >
                Send me the workflow
                <ArrowUpRight className="size-4" />
              </a>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex h-11 items-center gap-2 rounded-full border border-[#25D366]/35 bg-[#25D366]/10 px-5 text-[14px] font-medium text-white transition-colors hover:border-[#25D366]/60 hover:bg-[#25D366]/20"
              >
                <MessageCircle className="size-4 text-[#25D366]" />
                Chat on WhatsApp
              </a>
              <a
                href="#process"
                className="inline-flex h-11 items-center rounded-full border border-white/15 px-5 text-[14px] text-white/75 transition-colors hover:bg-white/[0.06] hover:text-white"
              >
                See the build
              </a>
            </div>
            <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-white/35">
              Opens my Fiverr profile · no polished brief required
            </p>
          </div>
          <div
            aria-hidden
            className="wordmark w-full text-center text-[40px] leading-[0.8] sm:text-[48px]"
          >
            {BRAND.wordmark}
          </div>
        </div>
      </div>
    </section>
  );
}
