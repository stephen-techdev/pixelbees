import { useEffect, useState } from "react";
import { scrollToTop } from "../lib/scroll";
import { useReducedMotion } from "framer-motion";
import { ChevronUp } from "./Icons";

export function BackToTop() {
  const reduce = useReducedMotion();
  const [show, setShow] = useState(false);

  // Only appear after the user scrolls away from the top of the page.
  useEffect(() => {
    let timeoutId: ReturnType<typeof setTimeout> | undefined;

    const update = () => setShow(window.scrollY > 0);
    update();

    const handleScroll = () => {
      if (timeoutId) clearTimeout(timeoutId);
      timeoutId = setTimeout(update, 100);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      if (timeoutId) clearTimeout(timeoutId);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <button
      type="button"
      className={`back-to-top${show ? " visible" : ""}`}
      onClick={() => (reduce ? window.scrollTo(0, 0) : scrollToTop())}
      aria-label="Back to top"
      tabIndex={show ? 0 : -1}
      aria-hidden={!show}
    >
      <ChevronUp className="back-to-top__icon" />
    </button>
  );
}
