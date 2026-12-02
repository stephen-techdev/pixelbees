import { useEffect, useState } from "react";
import { scrollToTop } from "../lib/scroll";
import { useReducedMotion } from "framer-motion";
import { ChevronUp } from "./Icons";

export function BackToTop() {
  const reduce = useReducedMotion();
  const [show, setShow] = useState(false);

  // Show back-to-top button when user scrolls down
  useEffect(() => {
    let timeoutId: any;
    const handleScroll = () => {
      clearTimeout(timeoutId);
      timeoutId = setTimeout(() => {
        const isAtTop = window.pageYOffset <= 0;
        setShow(!isAtTop);
      }, 150);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <button
      type="button"
      className="back-to-top"
      onClick={() => reduce ? window.scrollTo(0, 0) : scrollToTop()}
      aria-label="Back to top"
      style={{ display: show ? "block" : "none" }}
    >
      <ChevronUp className="back-to-top__icon" />
    </button>
  );
}