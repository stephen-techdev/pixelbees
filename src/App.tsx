import { useCallback, useEffect, useState } from "react";
import { About } from "./components/About";
import { Contact } from "./components/Contact";
import { Enquiry, type EnquirySeed } from "./components/Enquiry";
import { Experience } from "./components/Experience";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { Marquee } from "./components/Marquee";
import { Packages } from "./components/Packages";
import { Portfolio } from "./components/Portfolio";
import { Preloader } from "./components/Preloader";
import { Testimonials } from "./components/Testimonials";
import { WhatsAppButton } from "./components/WhatsAppButton";
import type { FormatId, PackageId } from "./data";
import { BackToTop } from "./components/BackToTop";
import { destroyScroll, initScroll, scrollToSection } from "./lib/scroll";

const sectionIds = ["home", "about", "portfolio", "experience", "packages", "enquire", "testimonials", "contact"];

export default function App() {
  const [ready, setReady] = useState(false);
  const [seed, setSeed] = useState<EnquirySeed | null>(null);

  useEffect(() => {
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
    // Start the smooth-scroll loop only after the entrance has finished, so
    // the intro does not compete with it for main-thread time.
    if (!ready) return;
    window.scrollTo(0, 0);
    initScroll();
    return () => destroyScroll();
  }, [ready]);

  useEffect(() => {
    if (!ready) return;
    // Keep anchors accurate once fonts and the preloader have settled.
    const hash = window.location.hash.replace("#", "");
    if (hash && sectionIds.includes(hash)) {
      window.setTimeout(() => scrollToSection(hash), 250);
    }
  }, [ready]);

  const handleLoaderDone = useCallback(() => setReady(true), []);

  const startEnquiry = useCallback((selection: { format: FormatId; pkg: PackageId }) => {
    setSeed({ format: selection.format, pkg: selection.pkg, nonce: Date.now() });
    window.setTimeout(() => scrollToSection("enquire"), 40);
  }, []);

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Preloader onDone={handleLoaderDone} />
      <Header />
      <main id="main">
        <Hero ready={ready} />
        <Marquee />
        <About />
        <Experience />
        <Portfolio />
        <Packages onEnquire={startEnquiry} />
        <Enquiry seed={seed} />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
      <WhatsAppButton />
      <BackToTop />
    </>
  );
}
