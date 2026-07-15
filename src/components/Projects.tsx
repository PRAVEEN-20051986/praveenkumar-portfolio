import { useState } from "react";
import { motion } from "framer-motion";
import { Github, ExternalLink, ChevronDown } from "lucide-react";
import { projects } from "../data/resume";
import { Reveal, SectionHeading } from "./Reveal";

export default function Projects() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="projects" className="relative mx-auto max-w-6xl px-6 py-28">
      <SectionHeading eyebrow="Projects" title="Things I've built" />
      <div className="grid gap-5 md:grid-cols-5">
        {projects.map((p, i) => {
          const isOpen = openIndex === i;
          const span = p.size === "large" ? "md:col-span-3" : "md:col-span-2";
          return (
            <Reveal key={p.title} delay={i * 0.12} className={span}>
              <motion.div
                layout
                className="glass group h-full overflow-hidden rounded-2xl transition-colors hover:border-emerald/30"
              >
                <div className="relative flex h-40 items-center justify-center overflow-hidden border-b border-glass bg-gradient-to-br from-emerald/15 via-aurora/10 to-transparent">
                  <span className="section-heading text-4xl font-semibold text-white/10 transition-transform duration-500 group-hover:scale-110">
                    {p.title
                      .split(" ")
                      .map((w) => w[0])
                      .join("")
                      .slice(0, 3)}
                  </span>
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(34,197,94,0.15),transparent_60%)]" />
                </div>

                <div className="p-6">
                  <h3 className="section-heading mb-2 text-xl text-white">{p.title}</h3>
                  <p className="mb-4 text-sm leading-relaxed text-white/55">{p.description}</p>

                  <div className="mb-4 flex flex-wrap gap-2">
                    {p.stack.map((s) => (
                      <span
                        key={s}
                        className="rounded-full border border-glass bg-white/5 px-2.5 py-1 text-[11px] text-white/60"
                      >
                        {s}
                      </span>
                    ))}
                  </div>

                  <button
                    onClick={() => setOpenIndex(isOpen ? null : i)}
                    className="mb-2 flex items-center gap-1.5 text-xs font-medium text-emerald/90 transition-colors hover:text-emerald"
                  >
                    Features
                    <ChevronDown
                      size={14}
                      className={`transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}
                    />
                  </button>

                  <motion.div
                    initial={false}
                    animate={{ height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0 }}
                    transition={{ duration: 0.35, ease: "easeInOut" }}
                    className="overflow-hidden"
                  >
                    <ul className="mb-4 space-y-1.5 pt-1">
                      {p.features.map((f) => (
                        <li key={f} className="flex gap-2 text-xs text-white/50">
                          <span className="mt-1 h-1 w-1 shrink-0 rounded-full bg-emerald/70" />
                          {f}
                        </li>
                      ))}
                    </ul>
                  </motion.div>

                  <div className="mt-2 flex gap-3">
                    <a
                      href={p.github}
                      className="flex items-center gap-1.5 rounded-full border border-glass bg-white/5 px-3.5 py-1.5 text-xs text-white/70 transition-colors hover:border-emerald/40 hover:text-white"
                    >
                      <Github size={13} />
                      GitHub
                    </a>
                    <a
                      href={p.demo}
                      className="flex items-center gap-1.5 rounded-full bg-emerald/10 px-3.5 py-1.5 text-xs text-emerald transition-colors hover:bg-emerald/20"
                    >
                      <ExternalLink size={13} />
                      Live Demo
                    </a>
                  </div>
                </div>
              </motion.div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
