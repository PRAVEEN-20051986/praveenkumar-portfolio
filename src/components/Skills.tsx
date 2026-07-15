import { skills } from "../data/resume";
import { Reveal, SectionHeading } from "./Reveal";

export default function Skills() {
  return (
    <section id="skills" className="relative mx-auto max-w-6xl px-6 py-28">
      <SectionHeading eyebrow="Skills" title="What I work with" />
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {Object.entries(skills).map(([group, items], i) => (
          <Reveal key={group} delay={i * 0.08}>
            <div className="group glass h-full rounded-2xl p-6 transition-all duration-300 hover:border-emerald/30 hover:shadow-[0_0_40px_-18px_rgba(16,185,129,0.6)]">
              <h3 className="section-heading mb-4 text-sm uppercase tracking-[0.2em] text-emerald/80">
                {group}
              </h3>
              <div className="flex flex-wrap gap-2">
                {items.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-glass bg-white/5 px-3 py-1 text-xs text-white/70 transition-colors group-hover:border-white/15"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
