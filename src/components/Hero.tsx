import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { scrollToSection } from "../lib/scroll";
import { ArrowRight } from "./Icons";
import { SplitLines } from "./Reveal";

type HeroProps = { ready: boolean };

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function Hero({ ready }: HeroProps) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "16%"]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "-13%"]);
  const fade = useTransform(scrollYProgress, [0, 0.85], [1, 0]);

  return (
    <section id="home" className="hero" ref={ref} aria-label="Introduction">
      <div className="hero__media">
        <motion.img
          src="/images/hero.webp"
          srcSet="/images/hero-720.webp 720w, /images/hero.webp 1024w"
          sizes="100vw"
          alt="Cinematic editorial portrait from the Pixel Bees archive"
          width={1024}
          height={1024}
          style={reduce ? undefined : { y: bgY }}
          initial={reduce ? false : { scale: 1.08 }}
          animate={{ scale: 1 }}
          transition={{ duration: 2.8, ease: EASE }}
          fetchPriority="high"
          decoding="async"
        />
      </div>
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
                scrollToSection("portfolio");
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
                scrollToSection("enquire");
              }}
            >
              Begin your story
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

      <motion.button
        type="button"
        className="hero__scroll"
        onClick={() => scrollToSection("about")}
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
