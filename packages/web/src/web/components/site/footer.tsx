import { Starfield } from "./starfield";
import { BRAND, FIVERR_URL } from "./content";

const COLUMNS = [
  {
    title: "Explore",
    links: [
      { label: "Services", href: "#services" },
      { label: "How it works", href: "#process" },
      { label: "Proof", href: "#proof" },
      { label: "FAQ", href: "#faq" },
    ],
  },
  {
    title: "Work with me",
    links: [
      { label: "Fiverr profile", href: FIVERR_URL },
      { label: "Start a project", href: FIVERR_URL },
    ],
  },
];

export function Footer() {
  return (
    <footer className="glow-soft relative overflow-hidden pt-[11vh]">
      <Starfield density={0.00008} />
      <div className="relative z-10 mx-auto max-w-[1160px] px-6">
        <div className="grid gap-12 border-b border-line pb-14 md:grid-cols-[1.3fr_repeat(2,minmax(0,1fr))]">
          <div>
            <p className="text-[15.5px] text-white">Get in touch</p>
            <p className="mt-2 max-w-[260px] text-[13.5px] leading-[1.55] text-white/50">
              Projects, scoping questions and partnerships all run through Fiverr.
            </p>
            <a
              href={FIVERR_URL}
              target="_blank"
              rel="noreferrer noopener"
              className="mt-5 inline-flex h-10 items-center rounded-full bg-white px-5 text-[13px] font-medium text-black"
            >
              Contact on Fiverr
            </a>
          </div>

          {COLUMNS.map((col) => (
            <div key={col.title}>
              <p className="font-mono text-[9.5px] uppercase tracking-[0.14em] text-white/30">
                {col.title}
              </p>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-[13.5px] text-white/60 transition-colors hover:text-white"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="flex flex-col items-center gap-6 py-10 text-center">
          <span className="wordmark font-brand text-[clamp(44px,11vw,150px)] leading-[0.9]">
            {BRAND.wordmark}
          </span>
          <p className="max-w-[520px] text-[12px] leading-[1.6] text-white/35">
            Ratings, reviews and seller level shown on this page reflect the Fiverr profile of{" "}
            {BRAND.person}. Client results are only published once verified.
          </p>
          <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-white/30">
            © 2026 {BRAND.studio}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
