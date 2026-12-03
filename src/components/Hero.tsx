import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { navigateTo } from "../lib/router";
import { heroSlides } from "../data";
import { ArrowRight } from "./Icons";
import { SplitLines } from "./Reveal";

type HeroProps = { ready: boolean };

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];
const SLIDE_MS = 6200;

const pad = (n: number) => String(n).padStart(2, "0");

export function Hero({ ready }: HeroProps) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "16%"]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "-13%"]);
  const fade = useTransform(scrollYProgress, [0, 0.85], [1, 0]);

  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  // Don't advance while the visitor is in another tab.
  useEffect(() => {
    const onVisibility = () => setPaused(document.hidden);
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  // Auto-advance, restarting the clock whenever the slide changes.
  useEffect(() => {
    if (reduce || paused || !ready) return;
    const id = window.setInterval(() => {
      setActive((i) => (i + 1) % heroSlides.length);
    }, SLIDE_MS);
    return () => window.clearInterval(id);
  }, [reduce, paused, ready, active]);

  // Warm the next frame so the cross-fade never lands on a blank image.
  useEffect(() => {
    const next = heroSlides[(active + 1) % heroSlides.length];
    const img = new Image();
    img.src = next.src;
  }, [active]);

  const slide = heroSlides[active];

  return (
    <section id="home" className="hero" ref={ref} aria-label="Introduction">
      <motion.div className="hero__media" style={reduce ? undefined : { y: bgY }}>
        <AnimatePresence initial={false}>
          <motion.div
            key={`backdrop-${slide.src}`}
            className="hero__backdrop"
            style={{ backgroundImage: `url("${slide.src}")` }}
            aria-hidden="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.15, ease: "easeInOut" }}
          />
          <motion.img
            key={slide.src}
            className="hero__slide"
            src={slide.src}
            alt={slide.alt}
            width={slide.width}
            height={slide.height}
            style={reduce ? undefined : { willChange: "opacity" }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ opacity: { duration: 1.15, ease: "easeInOut" } }}
            fetchPriority={active === 0 ? "high" : "auto"}
            decoding="async"
          />
        </AnimatePresence>
      </motion.div>
      <div className="hero__shade" aria-hidden="true" />
      <div className="hero__frame" aria-hidden="true" />
      <div className="hero__grain" aria-hidden="true" />

      <motion.div
        className="hero__inner shell"
        style={reduce ? undefined : { y: contentY, opacity: fade }}
      >
        <div className="hero__top">
          <motion.p
            className="hero__eyebrow"
            initial={{ opacity: 0 }}
            animate={ready ? { opacity: 1 } : {}}
            transition={{ delay: 0.75, duration: 1 }}
          >
            <span className="hairline" aria-hidden="true" />
            Fine Art <i>·</i> Fashion <i>·</i> Documentary
          </motion.p>
          <motion.p
            className="hero__status"
            initial={{ opacity: 0 }}
            animate={ready ? { opacity: 1 } : {}}
            transition={{ delay: 0.9, duration: 1 }}
          >
            <span className="dot" aria-hidden="true" />
            Now booking <span className="hero__status-year">2026 / 27</span>
          </motion.p>
        </div>

        <h1 className="hero__title">
          <SplitLines
            play={ready}
            delay={0.2}
            stagger={0.12}
            lines={[<>Every frame</>, <>tells a</>, <em>story.</em>]}
          />
        </h1>

        <div className="hero__bottom">
          <motion.p
            className="hero__lede"
            initial={{ opacity: 0, y: 18 }}
            animate={ready ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.95, duration: 1.1, ease: EASE }}
          >
            Creating timeless photographs through creativity, emotion and visual
            storytelling.
          </motion.p>

          <motion.div
            className="hero__ctas"
            initial={{ opacity: 0, y: 18 }}
            animate={ready ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 1.08, duration: 1.1, ease: EASE }}
          >
            <a
              className="btn btn--ivory"
              href="#portfolio"
              onClick={(e) => {
                e.preventDefault();
                navigateTo("portfolio");
              }}
            >
              View the portfolio
              <ArrowRight className="btn__icon" />
            </a>
            <a
              className="btn btn--ghost"
              href="#enquire"
              onClick={(e) => {
                e.preventDefault();
                navigateTo("enquire");
              }}
            >
              Begin your story
              <ArrowRight className="btn__icon" />
            </a>
          </motion.div>

          <motion.div
            className="hero__coords"
            initial={{ opacity: 0 }}
            animate={ready ? { opacity: 1 } : {}}
            transition={{ delay: 1.2, duration: 1 }}
            aria-hidden="true"
          >
            <span>Est. 2016</span>
            <span>Salem · India</span>
            <span>11.66° N / 78.14° E</span>
          </motion.div>
        </div>
      </motion.div>

      <motion.div
        className="hero__nav"
        initial={{ opacity: 0 }}
        animate={ready ? { opacity: 1 } : {}}
        transition={{ delay: 1.35, duration: 1 }}
      >
        <span className="hero__nav-count" aria-hidden="true">
          <em>{pad(active + 1)}</em> / {pad(heroSlides.length)}
        </span>
        <div className="hero__dots" role="group" aria-label="Featured photographs">
          {heroSlides.map((s, i) => (
            <button
              key={s.src}
              type="button"
              className={`hero__dot${i === active ? " is-active" : ""}`}
              aria-label={`Show photograph ${i + 1} of ${heroSlides.length}`}
              aria-current={i === active ? "true" : undefined}
              onClick={() => setActive(i)}
            >
              <span aria-hidden="true" />
            </button>
          ))}
        </div>
      </motion.div>

      <motion.button
        type="button"
        className="hero__scroll"
        onClick={() => navigateTo("about")}
        initial={{ opacity: 0 }}
        animate={ready ? { opacity: 1 } : {}}
        transition={{ delay: 1.35, duration: 1 }}
        aria-label="Scroll to the about section"
      >
        <span className="hero__scroll-text">Scroll</span>
        <span className="hero__scroll-track" aria-hidden="true">
          <span className="hero__scroll-dot" />
        </span>
      </motion.button>

      <motion.div
        className="hero__aside"
        initial={{ opacity: 0 }}
        animate={ready ? { opacity: 1 } : {}}
        transition={{ delay: 1.3, duration: 1 }}
        aria-hidden="true"
      >
        <span>Emotion, framed in light</span>
      </motion.div>
    </section>
  );
}
