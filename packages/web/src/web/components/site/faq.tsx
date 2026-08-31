import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Mail, Plus } from "lucide-react";
import { Reveal, SectionHead } from "./primitives";
import { FAQS, FIVERR_URL } from "./content";

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="glow-soft relative overflow-hidden py-[13vh]">
      <div className="relative z-10 mx-auto max-w-[1160px] px-6">
        <SectionHead
          eyebrow="FAQ"
          title="Before you send the workflow"
          subtitle="Practical answers about the build, scope, tools, review, and ownership."
        />

        <div className="mt-14 grid gap-4 md:grid-cols-[1fr_320px] md:items-start">
          <div className="card-surface overflow-hidden rounded-2xl">
            {FAQS.map((item, i) => {
              const isOpen = open === i;
              const questionId = `faq-question-${i}`;
              const answerId = `faq-answer-${i}`;
              return (
                <div key={item.q} className="border-b border-line last:border-b-0">
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? null : i)}
                    id={questionId}
                    aria-expanded={isOpen}
                    aria-controls={answerId}
                    className="flex w-full items-center justify-between gap-6 px-5 py-5 text-left transition-colors hover:bg-white/[0.02] sm:px-6"
                  >
                    <span className="text-[15px] text-white">{item.q}</span>
                    <Plus
                      className={`size-4 shrink-0 text-white/40 transition-transform duration-300 ${
                        isOpen ? "rotate-45" : ""
                      }`}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen ? (
                      <motion.section
                        id={answerId}
                        aria-labelledby={questionId}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="px-5 pb-5 text-[13.5px] leading-[1.6] text-white/55 sm:px-6 sm:pr-16">
                          {item.a}
                        </p>
                      </motion.section>
                    ) : null}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          <Reveal delay={140}>
            <div className="card-surface rounded-2xl p-6">
              <span className="flex size-9 items-center justify-center rounded-xl border border-line bg-white/[0.04] text-blue-soft">
                <Mail className="size-4" />
              </span>
              <p className="mt-5 text-[15.5px] text-white">Not sure where to start?</p>
              <p className="mt-2 text-[13.5px] leading-[1.55] text-white/50">
                Send the trigger, the tools involved, and the part that keeps repeating. I’ll tell
                you whether it fits this build or needs a smaller first step.
              </p>
              <a
                href={FIVERR_URL}
                target="_blank"
                rel="noreferrer noopener"
                className="mt-5 inline-flex items-center gap-2 rounded-full border border-line bg-white/[0.03] px-4 py-2.5 font-mono text-[11.5px] text-white/80 transition-colors hover:bg-white/[0.07]"
              >
                Send me the workflow
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
