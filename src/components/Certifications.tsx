import { BadgeCheck } from "lucide-react";
import { certifications } from "../data/resume";
import { Reveal, SectionHeading } from "./Reveal";

export default function Certifications() {
  return (
    <section id="certifications" className="relative mx-auto max-w-6xl px-6 py-28">
      <SectionHeading eyebrow="Certifications" title="Verified learning" />
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {certifications.map((c, i) => (
          <Reveal key={c.name} delay={i * 0.08}>
            <div className="group glass relative h-full overflow-hidden rounded-2xl p-6 text-center transition-all duration-300 hover:-translate-y-1.5 hover:border-emerald/30 hover:shadow-[0_0_36px_-14px_rgba(34,197,94,0.6)]">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-emerald/20 to-teal-glow/10 text-emerald transition-transform duration-300 group-hover:scale-110">
                <BadgeCheck size={24} />
              </div>
              <h3 className="section-heading mb-1 text-sm leading-snug text-white">{c.name}</h3>
              <p className="text-xs text-white/45">{c.issuer}</p>
              <p className="mt-1 text-[11px] text-white/30">{c.year}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
