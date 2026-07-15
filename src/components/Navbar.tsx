import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Terminal } from "lucide-react";

const LINKS = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "internship", label: "Internship" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];

export default function Navbar({ onOpenTerminal }: { onOpenTerminal: () => void }) {
  const [active, setActive] = useState("about");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    LINKS.forEach((l) => {
      const el = document.getElementById(l.id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
      className="fixed left-1/2 top-4 z-50 w-[min(94vw,64rem)] -translate-x-1/2"
    >
      <nav className="glass flex items-center justify-between rounded-full px-4 py-2.5 sm:px-6">
        <a href="#hero" className="font-display text-sm font-semibold tracking-tight text-white sm:text-base">
          P<span className="text-gradient">M</span>
        </a>
        <ul className="hidden items-center gap-1 md:flex">
          {LINKS.map((l) => (
            <li key={l.id}>
              <a
                href={`#${l.id}`}
                className={`relative rounded-full px-3.5 py-1.5 text-sm transition-colors ${
                  active === l.id ? "text-white" : "text-white/50 hover:text-white/80"
                }`}
              >
                {active === l.id && (
                  <motion.span
                    layoutId="nav-active"
                    className="absolute inset-0 rounded-full bg-white/10"
                    transition={{ type: "spring", stiffness: 350, damping: 30 }}
                  />
                )}
                <span className="relative">{l.label}</span>
              </a>
            </li>
          ))}
        </ul>
        <button
          onClick={onOpenTerminal}
          className="flex items-center gap-1.5 rounded-full border border-glass bg-white/5 px-3 py-1.5 text-xs text-white/70 transition-colors hover:border-emerald/40 hover:text-white"
          aria-label="Open AI terminal (Ctrl+J)"
        >
          <Terminal size={13} />
          <span className="hidden sm:inline">⌘J</span>
        </button>
      </nav>
    </motion.header>
  );
}
