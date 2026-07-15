import { motion } from "framer-motion";
import { ReactNode } from "react";

export function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7, ease: "easeOut", delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function SectionHeading({
  eyebrow,
  title,
}: {
  eyebrow: string;
  title: string;
}) {
  return (
    <Reveal className="mb-14 text-center">
      <span className="mb-3 inline-block font-display text-xs uppercase tracking-[0.35em] text-emerald/80">
        {eyebrow}
      </span>
      <h2 className="section-heading text-3xl font-semibold text-white sm:text-5xl">
        {title}
      </h2>
    </Reveal>
  );
}
