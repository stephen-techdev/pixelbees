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
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const previousFocus = useRef<HTMLElement | null>(null);
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const item = items[index];

  // Lock the page and trap focus inside the dialog for its whole lifetime.
  useEffect(() => {
    previousFocus.current = document.activeElement as HTMLElement | null;
    const root = document.getElementById("root");
    root?.setAttribute("inert", "");
    lockScroll();
    const focusTimer = window.setTimeout(() => closeRef.current?.focus(), 80);

    return () => {
      window.clearTimeout(focusTimer);
      root?.removeAttribute("inert");
      unlockScroll();
      previousFocus.current?.focus();
    };
  }, []);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        onNavigate((index - 1 + items.length) % items.length);
        return;
      }
      if (event.key === "ArrowRight") {
        event.preventDefault();
        onNavigate((index + 1) % items.length);
        return;
      }
      if (event.key !== "Tab") return;

      const focusable = Array.from(
        dialogRef.current?.querySelectorAll<HTMLElement>(
          'button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])'
        ) ?? []
      );
      if (!focusable.length) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const current = document.activeElement;

      if (event.shiftKey && (current === first || current === dialogRef.current)) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && current === last) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [index, items.length, onClose, onNavigate]);

  // Warm the browser cache for the next and previous frames.
  useEffect(() => {
    if (items.length < 2) return;
    const neighbours = [
      items[(index + 1) % items.length],
      items[(index - 1 + items.length) % items.length],
    ];
    neighbours.forEach((neighbour) => {
      if (!neighbour) return;
      const image = new Image();
      image.src = neighbour.image;
    });
  }, [index, items]);

  if (!item) return null;

  const swipe = (direction: "prev" | "next") =>
    onNavigate(
      direction === "next"
        ? (index + 1) % items.length
        : (index - 1 + items.length) % items.length
    );

  return createPortal(
    <motion.div
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={`${item.title} — full screen image`}
      ref={dialogRef}
      tabIndex={-1}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
      onClick={onClose}
      data-lenis-prevent
    >
      <div className="lightbox__bar" onClick={(e) => e.stopPropagation()}>
        <span className="lightbox__count" aria-live="polite">
          {String(index + 1).padStart(2, "0")}
          <i>/</i>
          {String(items.length).padStart(2, "0")}
        </span>
        <span className="lightbox__cat">{categoryLabel(item.category)}</span>
        <button
          ref={closeRef}
          type="button"
          className="lightbox__close"
          onClick={onClose}
          aria-label="Close lightbox"
        >
          <Close className="lightbox__icon" />
        </button>
      </div>

      <div
        className="lightbox__stage"
        onClick={(e) => e.stopPropagation()}
        onTouchStart={(event) => {
          const touch = event.changedTouches[0];
          touchStart.current = { x: touch.clientX, y: touch.clientY };
        }}
        onTouchEnd={(event) => {
          if (!touchStart.current) return;
          const touch = event.changedTouches[0];
          const dx = touch.clientX - touchStart.current.x;
          const dy = touch.clientY - touchStart.current.y;
          touchStart.current = null;
          if (Math.abs(dx) < 52 || Math.abs(dx) < Math.abs(dy)) return;
          swipe(dx < 0 ? "next" : "prev");
        }}
      >
        <button
          type="button"
          className="lightbox__nav lightbox__nav--prev"
          onClick={() => swipe("prev")}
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
            <img
              src={item.image}
              alt={item.alt}
              width={item.width}
              height={item.height}
              decoding="async"
            />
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
          onClick={() => swipe("next")}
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
