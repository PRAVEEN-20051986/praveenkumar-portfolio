import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Download, Github, Linkedin, Mail } from "lucide-react";
import { profile } from "../data/resume";

function useTypewriter(words: string[]) {
  const [text, setText] = useState("");
  const [wordIndex, setWordIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = words[wordIndex % words.length];
    const speed = deleting ? 40 : 80;
    const pause = 1400;

    const timeout = setTimeout(() => {
      if (!deleting) {
        if (text.length < current.length) {
          setText(current.slice(0, text.length + 1));
        } else {
          setTimeout(() => setDeleting(true), pause);
        }
      } else {
        if (text.length > 0) {
          setText(current.slice(0, text.length - 1));
        } else {
          setDeleting(false);
          setWordIndex((i) => i + 1);
        }
      }
    }, speed);

    return () => clearTimeout(timeout);
  }, [text, deleting, wordIndex, words]);

  return text;
}

export default function Hero() {
  const typed = useTypewriter(profile.roles);

  return (
    <section
      id="hero"
      className="relative flex min-h-screen flex-col items-center justify-center px-6 pt-32 text-center"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="mb-8 flex h-28 w-28 items-center justify-center rounded-full border border-glass bg-glass/60 font-display text-3xl text-white shadow-[0_0_60px_-10px_rgba(34,197,94,0.5)] sm:h-32 sm:w-32"
      >
        PM
      </motion.div>

      <motion.h1
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut", delay: 0.15 }}
        className="section-heading text-5xl font-semibold tracking-tight text-white sm:text-7xl md:text-8xl"
      >
        {profile.name}
      </motion.h1>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut", delay: 0.3 }}
        className="mt-5 h-8 font-display text-xl text-white/70 sm:text-2xl"
      >
        <span className="text-gradient">{typed}</span>
        <span className="ml-1 inline-block h-6 w-[2px] animate-blink bg-emerald align-middle" />
      </motion.div>

      <motion.p
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut", delay: 0.45 }}
        className="mt-6 max-w-2xl text-balance text-sm text-white/50 sm:text-base"
      >
        {profile.summary}
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut", delay: 0.6 }}
        className="mt-10 flex flex-wrap items-center justify-center gap-3"
      >
        <a
          href={profile.resumeFile}
          className="group flex items-center gap-2 rounded-full bg-emerald px-5 py-2.5 text-sm font-medium text-base transition-all hover:shadow-[0_0_30px_-4px_rgba(34,197,94,0.7)]"
        >
          <Download size={16} className="transition-transform group-hover:-translate-y-0.5" />
          Download Resume
        </a>
        <a
          href={profile.github}
          className="flex items-center gap-2 rounded-full border border-glass bg-white/5 px-5 py-2.5 text-sm text-white/80 transition-colors hover:border-emerald/40 hover:text-white"
        >
          <Github size={16} />
          GitHub
        </a>
        <a
          href={profile.linkedin}
          className="flex items-center gap-2 rounded-full border border-glass bg-white/5 px-5 py-2.5 text-sm text-white/80 transition-colors hover:border-emerald/40 hover:text-white"
        >
          <Linkedin size={16} />
          LinkedIn
        </a>
        <a
          href="#contact"
          className="flex items-center gap-2 rounded-full border border-glass bg-white/5 px-5 py-2.5 text-sm text-white/80 transition-colors hover:border-emerald/40 hover:text-white"
        >
          <Mail size={16} />
          Contact
        </a>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 8, 0] }}
        transition={{ opacity: { delay: 1, duration: 1 }, y: { repeat: Infinity, duration: 2 } }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-xs uppercase tracking-[0.3em] text-white/30"
      >
        Scroll
      </motion.div>
    </section>
  );
}
