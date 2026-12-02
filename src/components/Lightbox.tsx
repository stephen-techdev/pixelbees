import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { categories, type Work } from "../data";
import { lockScroll, unlockScroll } from "../lib/scroll";
import { ArrowLeft, ArrowRight, Close } from "./Icons";

type LightboxProps = {
  items: Work[];
  index: number;
  onClose: () => void;
  onNavigate: (nextIndex: number) => void;
};

const categoryLabel = (id: Work["category"]) =>
  categories.find((c) => c.id === id)?.label ?? "";

export function Lightbox({ items, index, onClose, onNavigate }: LightboxProps) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const previousFocus = useRef<HTMLElement | null>(null);
  const item = items[index];

  useEffect(() => {
    previousFocus.current = document.activeElement as HTMLElement | null;
    lockScroll();
    const focusTimer = window.setTimeout(() => closeRef.current?.focus(), 80);

    return () => {
      window.clearTimeout(focusTimer);
      unlockScroll();
      previousFocus.current?.focus();
    };
  }, []);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowLeft") onNavigate((index - 1 + items.length) % items.length);
      if (event.key === "ArrowRight") onNavigate((index + 1) % items.length);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [index, items.length, onClose, onNavigate]);

  if (!item) return null;

  return createPortal(
    <motion.div
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={`${item.title} — full screen image`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
      onClick={onClose}
      data-lenis-prevent
    >
      <div className="lightbox__bar" onClick={(e) => e.stopPropagation()}>
        <span className="lightbox__count">
          {String(index + 1).padStart(2, "0")}
          <i>/</i>
          {String(items.length).padStart(2, "0")}
        </span>
        <span className="lightbox__cat">{categoryLabel(item.category)}</span>
        <button ref={closeRef} type="button" className="lightbox__close" onClick={onClose} aria-label="Close lightbox">
          <Close className="lightbox__icon" />
        </button>
      </div>

      <div className="lightbox__stage" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="lightbox__nav lightbox__nav--prev"
          onClick={() => onNavigate((index - 1 + items.length) % items.length)}
          aria-label="Previous image"
        >
          <ArrowLeft className="lightbox__nav-icon" />
        </button>

        <AnimatePresence mode="wait">
          <motion.figure
            className="lightbox__figure"
            key={item.id}
            initial={{ opacity: 0, scale: 0.985 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.99 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          >
            <img src={item.image} alt={item.alt} decoding="async" />
            <figcaption className="lightbox__caption">
              <span className="lightbox__title">{item.title}</span>
              <span className="lightbox__meta">
                {item.location} · {item.year}
              </span>
            </figcaption>
          </motion.figure>
        </AnimatePresence>

        <button
          type="button"
          className="lightbox__nav lightbox__nav--next"
          onClick={() => onNavigate((index + 1) % items.length)}
          aria-label="Next image"
        >
          <ArrowRight className="lightbox__nav-icon" />
        </button>
      </div>

      <p className="lightbox__hint">Use arrow keys to browse · Esc to close</p>
    </motion.div>,
    document.body
  );
}
