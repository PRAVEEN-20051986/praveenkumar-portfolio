import { Briefcase } from "lucide-react";
import { internship } from "../data/resume";
import { Reveal, SectionHeading } from "./Reveal";

export default function Internship() {
  return (
    <section id="internship" className="relative mx-auto max-w-4xl px-6 py-28">
      <SectionHeading eyebrow="Experience" title="Internship" />
      <Reveal>
        <div className="relative pl-10">
          <div className="absolute left-[15px] top-2 bottom-2 w-px bg-gradient-to-b from-emerald via-aurora/40 to-transparent" />
          <div className="absolute left-0 top-1 flex h-8 w-8 items-center justify-center rounded-full border border-emerald/40 bg-glass text-emerald shadow-[0_0_20px_-4px_rgba(34,197,94,0.6)]">
            <Briefcase size={15} />
          </div>
          <div className="glass rounded-2xl p-7">
            <div className="mb-1 flex flex-wrap items-center justify-between gap-2">
              <h3 className="section-heading text-xl text-white">{internship.title}</h3>
              <span className="rounded-full bg-emerald/10 px-3 py-1 text-xs font-medium text-emerald">
                {internship.grade}
              </span>
            </div>
            <p className="mb-1 text-sm text-white/60">{internship.org}</p>
            <p className="mb-4 text-xs uppercase tracking-wider text-white/35">{internship.duration}</p>
            <ul className="space-y-2">
              {internship.points.map((pt) => (
                <li key={pt} className="flex gap-2 text-sm text-white/55">
                  <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-emerald/70" />
                  {pt}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
