import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import {
  profile,
  skills,
  projects,
  internship,
  education,
  certifications,
} from "../data/resume";

type Line = { type: "input" | "output"; text: string };

const HELP = `Available commands:
  help       show this list
  skills     list technical skills
  projects   list projects
  resume     resume summary + download
  contact    contact details
  github     github profile
  education  academic timeline
  clear      clear the terminal`;

function runCommand(cmd: string): string {
  const c = cmd.trim().toLowerCase();
  switch (c) {
    case "help":
      return HELP;
    case "skills":
      return Object.entries(skills)
        .map(([group, items]) => `${group}: ${items.join(", ")}`)
        .join("\n");
    case "projects":
      return projects
        .map((p, i) => `${i + 1}. ${p.title} — ${p.stack.join(", ")}`)
        .join("\n");
    case "resume":
      return `${profile.name} — ${profile.roles[0]}\n${profile.summary}\n\nDownload: ${profile.resumeFile}`;
    case "contact":
      return `Email: ${profile.email}\nPhone: ${profile.phone}\nLocation: ${profile.location}`;
    case "github":
      return `github.com/${profile.githubUsername}`;
    case "education":
      return education.map((e) => `${e.degree} — ${e.school} (${e.period})`).join("\n");
    case "certifications":
    case "certs":
      return certifications.map((c2) => `${c2.name} — ${c2.issuer} (${c2.year})`).join("\n");
    case "internship":
      return `${internship.title}\n${internship.org}\n${internship.duration} — ${internship.grade}`;
    case "clear":
      return "__CLEAR__";
    case "":
      return "";
    default:
      return `Command not found: "${cmd}". Type "help" to see available commands.`;
  }
}

export default function AITerminal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [lines, setLines] = useState<Line[]>([
    { type: "output", text: `Welcome to ${profile.name}'s AI terminal.` },
    { type: "output", text: HELP },
  ]);
  const [value, setValue] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 150);
  }, [open]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [lines]);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const result = runCommand(value);
    if (result === "__CLEAR__") {
      setLines([]);
    } else {
      setLines((prev) => [
        ...prev,
        { type: "input", text: value },
        ...(result ? [{ type: "output" as const, text: result }] : []),
      ]);
    }
    setValue("");
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[90] flex items-start justify-center bg-black/60 p-4 pt-24 backdrop-blur-sm sm:pt-32"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.97 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            onClick={(e) => e.stopPropagation()}
            className="glass w-full max-w-2xl overflow-hidden rounded-2xl border border-emerald/20 shadow-[0_0_60px_-10px_rgba(34,197,94,0.35)]"
          >
            <div className="flex items-center justify-between border-b border-glass px-4 py-3">
              <div className="flex items-center gap-2">
                <span className="h-3 w-3 rounded-full bg-[#FF5F56]" />
                <span className="h-3 w-3 rounded-full bg-[#FFBD2E]" />
                <span className="h-3 w-3 rounded-full bg-[#27C93F]" />
                <span className="ml-3 font-display text-xs text-white/40">ai-terminal</span>
              </div>
              <button onClick={onClose} className="text-white/40 hover:text-white" aria-label="Close terminal">
                <X size={16} />
              </button>
            </div>

            <div className="h-80 overflow-y-auto p-4 font-mono text-[13px] leading-relaxed">
              {lines.map((l, i) => (
                <div key={i} className={l.type === "input" ? "text-white" : "whitespace-pre-wrap text-emerald/90"}>
                  {l.type === "input" ? `> ${l.text}` : l.text}
                </div>
              ))}
              <div ref={bottomRef} />
            </div>

            <form onSubmit={handleSubmit} className="flex items-center gap-2 border-t border-glass px-4 py-3">
              <span className="text-emerald">{">"}</span>
              <input
                ref={inputRef}
                value={value}
                onChange={(e) => setValue(e.target.value)}
                className="flex-1 bg-transparent font-mono text-sm text-white outline-none placeholder:text-white/25"
                placeholder="type a command..."
                autoComplete="off"
                spellCheck={false}
              />
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
