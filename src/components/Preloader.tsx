import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import { site } from "../data";
import { BeeIllustration } from "./BeeIllustration";

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];
const INTRO_KEY = "pb-intro";
const INTRO_DURATION = 1600;

/**
 * First-visit entrance. The original sequence — black curtain, wordmark,
 * progress line, clip-path exit — is preserved and now led by an original
 * animated bee illustration.
 */
export function Preloader({ onDone }: { onDone: () => void }) {
  const reduce = useReducedMotion();
  const [visible, setVisible] = useState(() => {
    if (typeof window === "undefined") return false;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
    try {
      return sessionStorage.getItem(INTRO_KEY) !== "true";
    } catch {
      return true;
    }
  });

  useEffect(() => {
    if (reduce) {
      setVisible(false);
      onDone();
      return;
    }

    let seen = false;
    try {
      seen = sessionStorage.getItem(INTRO_KEY) === "true";
    } catch {
      // Private browsing can block storage. The intro simply plays once.
    }

    if (seen) {
      setVisible(false);
      onDone();
      return;
    }

    const timer = window.setTimeout(() => {
      try {
        sessionStorage.setItem(INTRO_KEY, "true");
      } catch {
        // Ignore storage failures — the site must never stay blocked.
      }
      setVisible(false);
      onDone();
    }, INTRO_DURATION);

    return () => window.clearTimeout(timer);
  }, [reduce, onDone]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="preloader"
          aria-hidden="true"
          initial={{ clipPath: "inset(0 0 0% 0)" }}
          exit={{ clipPath: "inset(0 0 100% 0)" }}
          transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
        >
          <div className="preloader__glow" />
          <div className="preloader__grain" />

          <motion.div
            className="preloader__bee"
            initial={{ x: -110, y: 70, opacity: 0, rotate: -16, scale: 0.82 }}
            animate={{ x: 0, y: 0, opacity: 1, rotate: 0, scale: 1 }}
            transition={{ duration: 1.2, ease: EASE }}
          >
            <BeeIllustration className="bee bee--intro" />
          </motion.div>

          <div className="preloader__center">
            <motion.span
              className="preloader__rule"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 1.0, delay: 0.1, ease: EASE }}
              aria-hidden="true"
            />
            <motion.p
              className="preloader__name"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.15, ease: EASE }}
            >
              Pixel Bees
            </motion.p>
            <motion.p
              className="preloader__sub"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.35 }}
            >
              Photography
            </motion.p>
            <div className="preloader__bar">
              <motion.span
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 1.45, ease: [0.65, 0, 0.35, 1] }}
              />
            </div>
          </div>

          <div className="preloader__foot">
            <span>
              {site.city}, {site.country}
            </span>
            <span>Emotion, framed in light</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
