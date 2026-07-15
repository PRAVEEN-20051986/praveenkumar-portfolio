import { useState } from "react";
import { Github, Linkedin, Mail, Phone, MapPin, Send } from "lucide-react";
import { profile } from "../data/resume";
import { Reveal, SectionHeading } from "./Reveal";

export default function Contact() {
  const [sent, setSent] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    // Wire this up to your email service (e.g. Formspree, EmailJS) of choice.
    setSent(true);
  }

  return (
    <section id="contact" className="relative mx-auto max-w-5xl px-6 py-28">
      <SectionHeading eyebrow="Contact" title="Let's build something" />
      <div className="grid gap-6 md:grid-cols-5">
        <Reveal className="md:col-span-2">
          <div className="glass flex h-full flex-col justify-between rounded-2xl p-7">
            <div>
              <h3 className="section-heading mb-4 text-lg text-white">Reach me directly</h3>
              <div className="space-y-3 text-sm text-white/60">
                <div className="flex items-center gap-3">
                  <Mail size={16} className="text-emerald" />
                  {profile.email}
                </div>
                <div className="flex items-center gap-3">
                  <Phone size={16} className="text-emerald" />
                  {profile.phone}
                </div>
                <div className="flex items-center gap-3">
                  <MapPin size={16} className="text-emerald" />
                  {profile.location}
                </div>
              </div>
            </div>
            <div className="mt-8 flex gap-3">
              <a
                href={profile.github}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-glass bg-white/5 text-white/70 transition-colors hover:border-emerald/40 hover:text-white"
                aria-label="GitHub"
              >
                <Github size={17} />
              </a>
              <a
                href={profile.linkedin}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-glass bg-white/5 text-white/70 transition-colors hover:border-emerald/40 hover:text-white"
                aria-label="LinkedIn"
              >
                <Linkedin size={17} />
              </a>
              <a
                href={`mailto:${profile.email}`}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-glass bg-white/5 text-white/70 transition-colors hover:border-emerald/40 hover:text-white"
                aria-label="Email"
              >
                <Mail size={17} />
              </a>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.1} className="md:col-span-3">
          <form onSubmit={handleSubmit} className="glass rounded-2xl p-7">
            <div className="grid gap-4 sm:grid-cols-2">
              <input
                required
                type="text"
                placeholder="Your name"
                className="rounded-xl border border-glass bg-white/5 px-4 py-3 text-sm text-white placeholder:text-white/30 outline-none focus:border-emerald/50"
              />
              <input
                required
                type="email"
                placeholder="Your email"
                className="rounded-xl border border-glass bg-white/5 px-4 py-3 text-sm text-white placeholder:text-white/30 outline-none focus:border-emerald/50"
              />
            </div>
            <textarea
              required
              rows={4}
              placeholder="Tell me about the role or project..."
              className="mt-4 w-full resize-none rounded-xl border border-glass bg-white/5 px-4 py-3 text-sm text-white placeholder:text-white/30 outline-none focus:border-emerald/50"
            />
            <button
              type="submit"
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-emerald px-5 py-3 text-sm font-medium text-base transition-all hover:shadow-[0_0_30px_-4px_rgba(34,197,94,0.7)] sm:w-auto"
            >
              <Send size={15} />
              {sent ? "Message sent" : "Send message"}
            </button>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
