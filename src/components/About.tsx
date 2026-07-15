import { GraduationCap, Code2, Sparkles } from "lucide-react";
import { Reveal, SectionHeading } from "./Reveal";

const CARDS = [
  {
    icon: GraduationCap,
    title: "Where I started",
    text: "Computer Science Engineering student at Paavai Engineering College, building a foundation across programming, databases, and software design.",
  },
  {
    icon: Code2,
    title: "How I learn",
    text: "By building — a full-stack AI dashboard with React.js, FastAPI and MongoDB, and a Python-based smart parking prototype, rather than theory alone.",
  },
  {
    icon: Sparkles,
    title: "Where I'm headed",
    text: "Backed by a Google-affiliated Android internship (Grade A) and 8+ certifications in NLP, Generative AI and MongoDB — seeking a Software Engineering, Full Stack, or AI/ML internship.",
  },
];

export default function About() {
  return (
    <section id="about" className="relative mx-auto max-w-6xl px-6 py-28">
      <SectionHeading eyebrow="About" title="Builder, not just a student" />
      <div className="grid gap-5 md:grid-cols-3">
        {CARDS.map((c, i) => (
          <Reveal key={c.title} delay={i * 0.12}>
            <div className="group glass h-full rounded-2xl p-7 transition-all duration-300 hover:-translate-y-1.5 hover:border-emerald/30 hover:shadow-[0_0_40px_-15px_rgba(34,197,94,0.5)]">
              <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-emerald/10 text-emerald transition-colors group-hover:bg-emerald/20">
                <c.icon size={20} />
              </div>
              <h3 className="section-heading mb-2 text-lg text-white">{c.title}</h3>
              <p className="text-sm leading-relaxed text-white/55">{c.text}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
