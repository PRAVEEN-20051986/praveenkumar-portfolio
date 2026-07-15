import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const LINES = [
  "Initializing Portfolio...",
  "Loading Projects...",
  "Connecting AI...",
  "Welcome, Recruiter.",
];

export default function Loader({ onDone }: { onDone: () => void }) {
  const [lineIndex, setLineIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    if (lineIndex >= LINES.length) {
      const t = setTimeout(() => {
        setExiting(true);
        setTimeout(onDone, 700);
      }, 400);
      return () => clearTimeout(t);
    }

    const current = LINES[lineIndex];
    if (charIndex < current.length) {
      const t = setTimeout(() => setCharIndex((c) => c + 1), 28);
      return () => clearTimeout(t);
    } else {
      const t = setTimeout(() => {
        setLineIndex((l) => l + 1);
        setCharIndex(0);
      }, 380);
      return () => clearTimeout(t);
    }
  }, [charIndex, lineIndex, onDone]);

  return (
    <AnimatePresence>
      {!exiting && (
        <motion.div
          exit={{ opacity: 0, filter: "blur(12px)" }}
          transition={{ duration: 0.7, ease: "easeInOut" }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-base"
        >
          <div className="w-[min(90vw,32rem)] font-display text-lg text-white/90 sm:text-xl">
            {LINES.slice(0, lineIndex).map((l, i) => (
              <div key={i} className="mb-2 text-white/30 line-through decoration-emerald/40">
                {l}
              </div>
            ))}
            {lineIndex < LINES.length && (
              <div className="mb-2 flex items-center">
                <span className="text-gradient">{LINES[lineIndex].slice(0, charIndex)}</span>
                <span className="ml-1 h-5 w-[2px] animate-blink bg-emerald" />
              </div>
            )}
          </div>
          <div className="mt-8 h-[2px] w-40 overflow-hidden rounded-full bg-white/10">
            <motion.div
              className="h-full bg-gradient-to-r from-emerald via-aurora to-teal-glow"
              initial={{ width: "0%" }}
              animate={{ width: `${((lineIndex) / LINES.length) * 100}%` }}
              transition={{ duration: 0.3 }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
