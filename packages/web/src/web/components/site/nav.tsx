import { useEffect, useState } from "react";
import { BRAND, FIVERR_URL } from "./content";

const LINKS = [
  { label: "The build", href: "#services" },
  { label: "How it works", href: "#process" },
  { label: "Proof", href: "#proof" },
  { label: "FAQ", href: "#faq" },
];

export function Nav() {
  const [solid, setSolid] = useState(false);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 80);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="pointer-events-none fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-4">
      <nav
        className={`pointer-events-auto flex w-full max-w-[980px] items-center justify-between gap-4 rounded-full border px-4 py-2 transition-[background-color,border-color,box-shadow] duration-500 sm:px-5 ${
          solid
            ? "border-line bg-black/70 backdrop-blur-xl"
            : "border-transparent bg-transparent"
        }`}
      >
        <a href="#top" className="font-brand text-[14px] font-black tracking-wide text-white">
          {BRAND.wordmark}
        </a>
        <div className="hidden items-center gap-1 md:flex">
          {LINKS.map((l) => (
            <a
              key={l.label}
              href={l.href}
              className="rounded-full px-3 py-1.5 text-[13px] text-white/55 transition-colors hover:bg-white/[0.06] hover:text-white"
            >
              {l.label}
            </a>
          ))}
        </div>
        <a
          href={FIVERR_URL}
          target="_blank"
          rel="noreferrer noopener"
          className="inline-flex h-9 items-center rounded-full bg-white px-4 text-[13px] font-medium text-black transition-shadow duration-300 hover:shadow-[0_0_34px_-6px_rgba(196,166,255,0.8)]"
        >
          Send me the workflow
        </a>
      </nav>
    </div>
  );
}
