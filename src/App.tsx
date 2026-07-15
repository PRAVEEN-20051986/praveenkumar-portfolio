import { useEffect, useState } from "react";
import AuroraBackground from "./components/AuroraBackground";
import CursorGlow from "./components/CursorGlow";
import Loader from "./components/Loader";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Internship from "./components/Internship";
import Certifications from "./components/Certifications";
import Education from "./components/Education";
import GithubSection from "./components/GithubSection";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import AITerminal from "./components/AITerminal";

export default function App() {
  const [loading, setLoading] = useState(true);
  const [terminalOpen, setTerminalOpen] = useState(false);

  useEffect(() => {
    function handleKey(e: KeyboardEvent) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "j") {
        e.preventDefault();
        setTerminalOpen((t) => !t);
      }
      if (e.key === "Escape") setTerminalOpen(false);
    }
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, []);

  return (
    <>
      {loading && <Loader onDone={() => setLoading(false)} />}
      <AuroraBackground />
      <div className="noise" />
      <CursorGlow />

      {!loading && (
        <>
          <Navbar onOpenTerminal={() => setTerminalOpen(true)} />
          <main className="relative z-10">
            <Hero />
            <About />
            <Skills />
            <Projects />
            <Internship />
            <Certifications />
            <Education />
            <GithubSection />
            <Contact />
          </main>
          <Footer />
          <AITerminal open={terminalOpen} onClose={() => setTerminalOpen(false)} />
        </>
      )}
    </>
  );
}
