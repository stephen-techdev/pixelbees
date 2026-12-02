import { useCallback, useEffect, useState } from "react";
import { About } from "./components/About";
import { Contact } from "./components/Contact";
import { Enquiry, type EnquirySeed } from "./components/Enquiry";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { Marquee } from "./components/Marquee";
import { Packages } from "./components/Packages";
import { Redirectional } from "./components/Redirectional";
import { Preloader } from "./components/Preloader";
import { WhatsAppButton } from "./components/WhatsAppButton";
import type { FormatId, PackageId } from "./data";
import { BackToTop } from "./components/BackToTop";
import { destroyScroll, initScroll, scrollToSection, scrollToTop } from "./lib/scroll";
import { navigateTo, routeFor, routeFromHash, type Route } from "./lib/router";

export default function App() {
  const [ready, setReady] = useState(false);
  const [seed, setSeed] = useState<EnquirySeed | null>(null);
  const [route, setRoute] = useState<Route>(() => routeFromHash());
  const [navTick, setNavTick] = useState(0);

  useEffect(() => {
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
    if (!ready) return;
    initScroll();
    return () => destroyScroll();
  }, [ready]);

  // Any hash change is a navigation request, even when it stays on the same page.
  useEffect(() => {
    const onHash = () => setNavTick((n) => n + 1);
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  useEffect(() => {
    if (!ready) return;

    const id = window.location.hash.replace(/^#\/?/, "");
    if (!id) {
      scrollToTop();
      return;
    }

    // A collection link should first switch to the collections page.
    const next = routeFor(id);
    if (next !== route) {
      setRoute(next);
      return;
    }

    // Wait for the target section to mount before measuring it.
    let attempts = 0;
    let timer = 0;
    const tick = () => {
      if (document.getElementById(id)) {
        scrollToSection(id);
        return;
      }
      if (attempts++ < 12) timer = window.setTimeout(tick, 60);
    };
    timer = window.setTimeout(tick, 120);
    return () => window.clearTimeout(timer);
  }, [ready, route, navTick]);

  const handleLoaderDone = useCallback(() => setReady(true), []);

  const startEnquiry = useCallback((selection: { format: FormatId; pkg: PackageId }) => {
    setSeed({ format: selection.format, pkg: selection.pkg, nonce: Date.now() });
    navigateTo("enquire");
  }, []);

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Preloader onDone={handleLoaderDone} />
      <Header route={route} />
      <main id="main">
        <div className="route" key={route}>
          {route === "home" ? (
            <>
              <Hero ready={ready} />
              <Marquee />
              <About />
              <Packages onEnquire={startEnquiry} />
              <Enquiry seed={seed} />
              <Contact />
            </>
          ) : (
            <Redirectional />
          )}
        </div>
      </main>
      <Footer />
      <WhatsAppButton />
      <BackToTop />
    </>
  );
}
