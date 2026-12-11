"use client";
import { useRef } from "react";
import { useScroll, useTransform } from "motion/react";
import { Photo, motion, useReducedMotion } from "../../shared";

export function Film({ base }: { base: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });
  const scale = useTransform(scrollYProgress, [0, 1], [0.68, 1.12]);
  const y = useTransform(scrollYProgress, [0, 1], [60, -30]);
  const opacity = useTransform(
    scrollYProgress,
    [0, 0.35, 0.75, 1],
    [0, 1, 1, 0],
  );
  return (
    <section className="fo-film" ref={ref}>
      <div className="fo-film-pin">
        <motion.div
          className="fo-film-image"
          style={reduced ? {} : { scale, y }}
        >
          <Photo
            src={`${base}/forest.jpg`}
            alt="Sunlight moving through a deep green forest"
          />
        </motion.div>
        <motion.h2 style={reduced ? {} : { opacity }}>
          Look a little longer.
        </motion.h2>
      </div>
    </section>
  );
}
