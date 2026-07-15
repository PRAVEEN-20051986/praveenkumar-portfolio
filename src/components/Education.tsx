import { GraduationCap } from "lucide-react";
import { education } from "../data/resume";
import { Reveal, SectionHeading } from "./Reveal";

export default function Education() {
  return (
    <section id="education" className="relative mx-auto max-w-4xl px-6 py-28">
      <SectionHeading eyebrow="Education" title="Academic timeline" />
      <div className="relative pl-10">
        <div className="absolute left-[15px] top-2 bottom-2 w-px bg-gradient-to-b from-emerald via-aurora/30 to-transparent" />
        <div className="space-y-8">
          {education.map((e, i) => (
            <Reveal key={e.degree} delay={i * 0.12} className="relative">
              <div className="absolute -left-10 top-1 flex h-8 w-8 items-center justify-center rounded-full border border-emerald/40 bg-glass text-emerald">
                <GraduationCap size={15} />
              </div>
              <div className="glass rounded-2xl p-6">
                <div className="mb-1 flex flex-wrap items-center justify-between gap-2">
                  <h3 className="section-heading text-lg text-white">{e.degree}</h3>
                  <span className="text-xs uppercase tracking-wider text-white/35">{e.period}</span>
                </div>
                <p className="text-sm text-white/55">{e.school}</p>
                <p className="mt-1 text-xs font-medium text-emerald/80">{e.detail}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
