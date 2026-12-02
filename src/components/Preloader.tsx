import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import { site } from "../data";

export function Preloader({ onDone }: { onDone: () => void }) {
  const reduce = useReducedMotion();
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (reduce) {
      setVisible(false);
      onDone();
      return;
    }

    const seen = sessionStorage.getItem("pb-intro");
    if (seen) {
      setVisible(false);
      onDone();
      return;
    }

    const timer = window.setTimeout(() => {
      sessionStorage.setItem("pb-intro", "true");
      setVisible(false);
      onDone();
    }, 1500);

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
          transition={{ duration: 1.05, ease: [0.76, 0, 0.24, 1] }}
        >
          <div className="preloader__center">
            <motion.p
              className="preloader__name"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            >
              Pixelbees
            </motion.p>
            <p className="preloader__sub">Photography</p>
            <div className="preloader__bar">
              <motion.span
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 1.35, ease: [0.65, 0, 0.35, 1] }}
              />
            </div>
          </div>
          <div className="preloader__foot">
            <span>{site.city}, {site.country}</span>
            <span>Emotion, framed in light</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
