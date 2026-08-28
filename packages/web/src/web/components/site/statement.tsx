import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { Starfield } from "./starfield";
import { STATEMENT } from "./content";

function Word({
  word,
  progress,
  range,
}: {
  word: string;
  progress: MotionValue<number>;
  range: [number, number];
}) {
  const opacity = useTransform(progress, range, [0.14, 1]);
  return (
    <motion.span style={{ opacity }} className="mr-[0.28em] inline-block">
      {word}
    </motion.span>
  );
}

export function Statement() {
  const ref = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.85", "start 0.15"],
  });

  const words = STATEMENT.split(" ");

  return (
    <section className="glow-soft relative overflow-hidden">
      <Starfield density={0.00012} />
      <div ref={ref} className="relative z-10 mx-auto max-w-[900px] px-6 py-[16vh]">
        <p className="flex flex-wrap justify-center text-center font-display text-[clamp(22px,3.2vw,38px)] font-light leading-[1.28] text-white">
          {words.map((word, i) => (
            <Word
              key={`${word}-${i}`}
              word={word}
              progress={scrollYProgress}
              range={[i / words.length, (i + 4) / words.length]}
            />
          ))}
        </p>
      </div>
      <div className="h-[22vh]" />
    </section>
  );
}
