import { AnimatePresence, motion } from "framer-motion";
import { useCallback, useMemo, useState, type CSSProperties } from "react";
import { categories, works, type CategoryId } from "../data";
import { scrollToSection } from "../lib/scroll";
import { ArrowRight, ArrowUpRight } from "./Icons";
import { Lightbox } from "./Lightbox";
import { Reveal, SplitLines } from "./Reveal";
import { SectionMeta } from "./SectionMeta";

type Filter = CategoryId | "all";

const counts = categories.reduce<Record<string, number>>((acc, cat) => {
  acc[cat.id] = cat.id === "all" ? works.length : works.filter((w) => w.category === cat.id).length;
  return acc;
}, {});

const labelFor = (id: CategoryId) => categories.find((c) => c.id === id)?.label ?? "";

export function Portfolio() {
  const [filter, setFilter] = useState<Filter>("all");
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const filtered = useMemo(
    () => (filter === "all" ? works : works.filter((work) => work.category === filter)),
    [filter]
  );

  const closeLightbox = useCallback(() => setOpenIndex(null), []);
  const navigate = useCallback(
    (next: number) => setOpenIndex(((next % filtered.length) + filtered.length) % filtered.length),
    [filtered.length]
  );

  const changeFilter = (id: Filter) => {
    setFilter(id);
    setOpenIndex(null);
  };

  return (
    <section id="portfolio" className="portfolio section section--light" aria-labelledby="portfolio-title">
      <div className="shell">
        <Reveal>
          <SectionMeta index="02" label="Selected Work" />
        </Reveal>

        <div className="portfolio__head">
          <h2 id="portfolio-title" className="display portfolio__title">
            <SplitLines inView lines={[<>A study in</>, <>light &amp;</>, <em>emotion.</em>]} />
          </h2>
          <Reveal className="portfolio__intro" delay={0.15}>
            <p>
              A curated archive of commissions — fashion editorials, wedding documentaries,
              fine art portraits and studio experiments. Each frame is built, not merely
              taken.
            </p>
            <span className="portfolio__archive">Archive 2025 — 2026</span>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <div
            className="filters"
            role="group"
            aria-label="Filter the portfolio by photography category"
          >
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                className={`filter ${filter === cat.id ? "is-active" : ""}`}
                aria-pressed={filter === cat.id}
                onClick={() => changeFilter(cat.id)}
              >
                <span>{cat.label}</span>
                <sup className="filter__count">{String(counts[cat.id]).padStart(2, "0")}</sup>
              </button>
            ))}
          </div>
        </Reveal>

        <p className="sr-only" aria-live="polite">
          Showing {filtered.length} {filtered.length === 1 ? "frame" : "frames"}
          {filter === "all" ? " from the archive" : ` in ${labelFor(filter as CategoryId)}`}.
        </p>

        <motion.div layout className="work-grid">
          <AnimatePresence mode="popLayout">
            {filtered.map((item, i) => (
              <motion.figure
                layout
                key={item.id}
                className={`work ${item.span === 12 ? "work--wide" : ""}`}
                style={{ "--span": item.span } as CSSProperties}
                initial={{ opacity: 0, y: 26 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              >
                <button
                  type="button"
                  className="work__media"
                  style={{ aspectRatio: item.ratio }}
                  onClick={() => setOpenIndex(i)}
                  aria-label={`Open ${item.title} in the full-screen lightbox`}
                  aria-haspopup="dialog"
                >
                  <img
                    src={item.image}
                    alt={item.alt}
                    width={item.width}
                    height={item.height}
                    loading="lazy"
                    decoding="async"
                    sizes="(max-width: 639px) 100vw, (max-width: 1023px) 60vw, 45vw"
                  />
                  <span className="work__veil" aria-hidden="true" />
                  <span className="work__view" aria-hidden="true">
                    View frame
                    <ArrowUpRight className="work__view-icon" />
                  </span>
                  <span className="work__num" aria-hidden="true">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="work__cat" aria-hidden="true">
                    {labelFor(item.category)}
                  </span>
                </button>
                <figcaption className="work__caption">
                  <span className="work__title">{item.title}</span>
                  <span className="work__sub">
                    {labelFor(item.category)}
                    <span className="work__dot" aria-hidden="true">
                      ·
                    </span>
                    {item.location} · {item.year}
                  </span>
                </figcaption>
              </motion.figure>
            ))}
          </AnimatePresence>
        </motion.div>

        <Reveal className="portfolio__foot">
          <p>
            {filtered.length} frame{filtered.length === 1 ? "" : "s"} in this selection
            <span className="portfolio__foot-rule" aria-hidden="true" />
            Full archive available on request
          </p>
          <button
            type="button"
            className="btn btn--outline-dark"
            onClick={() => scrollToSection("enquire")}
          >
            Commission a story
            <ArrowRight className="btn__icon" />
          </button>
        </Reveal>
      </div>

      <AnimatePresence>
        {openIndex !== null && (
          <Lightbox
            items={filtered}
            index={openIndex}
            onClose={closeLightbox}
            onNavigate={navigate}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
