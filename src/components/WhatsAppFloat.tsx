import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { site, waLink } from "../data";
import { WhatsApp } from "./Icons";

export function WhatsAppFloat() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 720);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.a
          className="wafloat"
          href={waLink("Hello Pixel Bees, I'd like to enquire about a photography commission.")}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Enquire with ${site.fullName} on WhatsApp`}
          initial={{ opacity: 0, y: 18, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 18, scale: 0.9 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        >
          <WhatsApp className="wafloat__icon" />
          <span className="wafloat__text">Enquire</span>
        </motion.a>
      )}
    </AnimatePresence>
  );
}
