import { scrollToTop } from "../lib/scroll";
import { useReducedMotion } from "framer-motion";
import { ChevronUp } from "./Icons";

export function BackToTop() {
  const reduce = useReducedMotion();

  return (
    <button
      type="button"
      className="back-to-top"
      onClick={() => reduce ? window.scrollTo(0, 0) : scrollToTop()}
      aria-label="Back to top"
    >
      <ChevronUp className="back-to-top__icon" />
    </button>
  );
}