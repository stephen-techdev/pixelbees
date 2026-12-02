import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useState } from "react";
import { testimonials } from "../data";
import { ArrowLeft, ArrowRight } from "./Icons";
import { Reveal, SplitLines } from "./Reveal";
import { SectionMeta } from "./SectionMeta";

export function Testimonials() {
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  const active = testimonials[index];

  const go = (target: number) => {
    const length = testimonials.length;
    const next = ((target % length) + length) % length;
    setIndex(next);
  };

  return (
    <section id="testimonials" className="testimonials section section--light" aria-labelledby="testimonials-title">
      <div className="shell">
        <Reveal>
          <SectionMeta index="06" label="Client Stories" />
        </Reveal>

        <div className="testimonials__head">
          <h2 id="testimonials-title" className="display testimonials__title">
            <SplitLines inView lines={[<>Words,</>, <em>kept.</em>]} />
          </h2>
          <Reveal className="testimonials__headright" delay={0.1}>
            <p>Six commissions. Six ways of remembering.</p>
            <div className="testimonials__nav">
              <button type="button" onClick={() => go(index - 1)} aria-label="Previous testimonial">
                <ArrowLeft className="testimonials__nav-icon" />
              </button>
              <span className="testimonials__count">
                {String(index + 1).padStart(2, "0")} <i>/</i> {String(testimonials.length).padStart(2, "0")}
              </span>
              <button type="button" onClick={() => go(index + 1)} aria-label="Next testimonial">
                <ArrowRight className="testimonials__nav-icon" />
              </button>
            </div>
          </Reveal>
        </div>

        <div className="testimonials__stage">
          <div className="testimonials__portrait">
            <AnimatePresence mode="wait">
              <motion.figure
                key={active.id}
                className="testimonials__frame"
                initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 1.04 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
              >
                <img
                  src={active.image}
                  alt={active.alt}
                  width={active.width}
                  height={active.height}
                  loading="lazy"
                  decoding="async"
                />
                <figcaption>
                  <span>{active.project}</span>
                  <span>{active.category}</span>
                </figcaption>
              </motion.figure>
            </AnimatePresence>
            <span className="testimonials__vertical" aria-hidden="true">
              Client archive — Selected commissions
            </span>
          </div>

          <div className="testimonials__content">
            <span className="testimonials__quotemark" aria-hidden="true">
              “
            </span>
            <div className="testimonials__quote-wrap" aria-live="polite">
              <AnimatePresence mode="wait">
                <motion.blockquote
                  key={active.id}
                  className="testimonials__quote"
                  initial={reduce ? { opacity: 0 } : { opacity: 0, y: 24, filter: "blur(6px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  exit={reduce ? { opacity: 0 } : { opacity: 0, y: -16, filter: "blur(4px)" }}
                  transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                >
                  <p>{active.quote}</p>
                  <footer>
                    <cite>{active.name}</cite>
                    <span>{active.category}</span>
                  </footer>
                </motion.blockquote>
              </AnimatePresence>
            </div>

            <div className="testimonials__thumbs" role="group" aria-label="Choose a client story">
              {testimonials.map((t, i) => (
                <button
                  key={t.id}
                  type="button"
                  className={`thumb ${i === index ? "is-active" : ""}`}
                  onClick={() => go(i)}
                  aria-label={`Show testimonial from ${t.name}`}
                  aria-pressed={i === index}
                >
                  <img
                    src={t.image}
                    alt=""
                    width={t.width}
                    height={t.height}
                    loading="lazy"
                    decoding="async"
                  />
                </button>
              ))}
            </div>

            <div className="testimonials__progress" aria-hidden="true">
              <span style={{ transform: `scaleX(${(index + 1) / testimonials.length})` }} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
