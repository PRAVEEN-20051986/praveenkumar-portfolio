import { Github } from "lucide-react";
import { profile } from "../data/resume";
import { Reveal, SectionHeading } from "./Reveal";

export default function GithubSection() {
  const user = profile.githubUsername;

  return (
    <section id="github" className="relative mx-auto max-w-5xl px-6 py-28">
      <SectionHeading eyebrow="Open Source" title="On GitHub" />
      <Reveal>
        <div className="glass rounded-2xl p-6 sm:p-8">
          <div className="mb-6 flex items-center justify-between">
            <div className="flex items-center gap-2 text-white/70">
              <Github size={16} />
              <span className="text-sm">github.com/{user}</span>
            </div>
            <a
              href={profile.github}
              className="rounded-full border border-glass bg-white/5 px-3.5 py-1.5 text-xs text-white/70 transition-colors hover:border-emerald/40 hover:text-white"
            >
              View profile
            </a>
          </div>

          <div className="overflow-x-auto rounded-xl border border-glass bg-black/20 p-3">
            <img
              src={`https://ghchart.rshah.org/22C55E/${user}`}
              alt={`${user} GitHub contribution graph`}
              className="min-w-[640px] w-full"
              loading="lazy"
            />
          </div>

          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <img
              src={`https://github-readme-stats.vercel.app/api?username=${user}&show_icons=true&hide_title=true&bg_color=00000000&title_color=22C55E&icon_color=10B981&text_color=e4e4e7&border_color=27272a&border_radius=16`}
              alt="GitHub stats"
              className="w-full"
              loading="lazy"
            />
            <img
              src={`https://github-readme-stats.vercel.app/api/top-langs/?username=${user}&layout=compact&hide_title=true&bg_color=00000000&title_color=22C55E&text_color=e4e4e7&border_color=27272a&border_radius=16`}
              alt="Most used languages"
              className="w-full"
              loading="lazy"
            />
          </div>
          <p className="mt-4 text-center text-xs text-white/30">
            Set your real GitHub username in <code>src/data/resume.ts</code> to activate live stats.
          </p>
        </div>
      </Reveal>
    </section>
  );
}
