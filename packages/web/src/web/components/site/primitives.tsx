import { useEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "../../lib/utils";

export function useReveal<T extends HTMLElement>(threshold = 0.18) {
  const ref = useRef<T | null>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setShown(true);
            io.disconnect();
          }
        }
      },
      { threshold, rootMargin: "0px 0px -8% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);

  return { ref, shown };
}

export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const { ref, shown } = useReveal<HTMLDivElement>();
  return (
    <div
      ref={ref}
      className={cn("reveal", shown && "is-in", className)}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return <p className={cn("eyebrow", className)}>{children}</p>;
}

export function WaitlistButton({
  className,
  size = "md",
}: {
  className?: string;
  size?: "sm" | "md";
}) {
  return (
    <a
      href="#waitlist"
      className={cn(
        "group relative inline-flex items-center justify-center overflow-hidden rounded-full bg-white font-medium text-black transition-all duration-300 hover:shadow-[0_0_40px_-6px_rgba(120,160,255,0.75)]",
        size === "sm" ? "h-9 px-4 text-[13px]" : "h-11 px-6 text-[14px]",
        className,
      )}
    >
      <span className="relative z-10">Join waitlist</span>
      <span className="pointer-events-none absolute inset-y-0 -left-1/3 w-1/3 skew-x-[-20deg] bg-gradient-to-r from-transparent via-white/60 to-transparent opacity-0 transition-opacity duration-300 group-hover:animate-[sweep_0.9s_ease-out] group-hover:opacity-100" />
    </a>
  );
}

export function SectionHead({
  eyebrow,
  title,
  subtitle,
  align = "center",
  cta = false,
}: {
  eyebrow: string;
  title: ReactNode;
  subtitle?: ReactNode;
  align?: "center" | "left";
  cta?: boolean;
}) {
  return (
    <div className={cn("relative z-10", align === "center" ? "text-center" : "text-left")}>
      <Reveal>
        <Eyebrow>{eyebrow}</Eyebrow>
      </Reveal>
      <Reveal delay={90}>
        <h2
          className={cn(
            "mt-5 text-[clamp(28px,4vw,44px)] text-white",
            align === "center" ? "mx-auto max-w-[640px]" : "max-w-[520px]",
          )}
        >
          {title}
        </h2>
      </Reveal>
      {subtitle ? (
        <Reveal delay={170}>
          <p
            className={cn(
              "mt-5 text-[16px] leading-[1.55] text-muted",
              align === "center" ? "mx-auto max-w-[460px]" : "max-w-[400px]",
            )}
          >
            {subtitle}
          </p>
        </Reveal>
      ) : null}
      {cta ? (
        <Reveal delay={240}>
          <div className={cn("mt-8 flex", align === "center" && "justify-center")}>
            <WaitlistButton />
          </div>
        </Reveal>
      ) : null}
    </div>
  );
}

export function Card({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn("card-surface relative overflow-hidden rounded-2xl", className)}>
      {children}
    </div>
  );
}

export function LiveClock({ className }: { className?: string }) {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  const date = now.toLocaleDateString("en-GB", { day: "numeric", month: "long" });
  const time = now.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: true,
  });

  return (
    <span className={cn("font-mono text-[11px] tracking-[0.06em] text-blue-soft", className)}>
      {date} • {time}
    </span>
  );
}

export function BulletRow({
  title,
  desc,
  icon,
}: {
  title: string;
  desc: string;
  icon: ReactNode;
}) {
  return (
    <div className="flex items-start gap-4 border-t border-line py-5 first:border-t-0">
      <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-lg border border-line bg-white/[0.04] text-blue-soft">
        {icon}
      </span>
      <div>
        <p className="text-[15px] font-medium text-white">{title}</p>
        <p className="mt-1 text-[13.5px] leading-[1.5] text-faint">{desc}</p>
      </div>
    </div>
  );
}
