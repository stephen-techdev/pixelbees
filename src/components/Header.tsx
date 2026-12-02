import { AnimatePresence, motion } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";
import { navLinks, site } from "../data";
import { useActiveSection, useScrolled } from "../lib/hooks";
import { lockScroll, unlockScroll } from "../lib/scroll";
import { navigateTo, type Route } from "../lib/router";
import { ArrowUpRight, BeeMark, Close, Instagram, WhatsApp } from "./Icons";
import { BeeIllustration } from "./BeeIllustration";
import { WhatsAppLink } from "./WhatsAppButton";

const SECTION_IDS = navLinks.map((l) => l.id);
const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

type HeaderProps = { route: Route };

export function Header({ route }: HeaderProps) {
  const scrolled = useScrolled(80);
  const active = useActiveSection(SECTION_IDS, route);
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const burgerRef = useRef<HTMLButtonElement>(null);

  const close = useCallback(() => {
    setOpen(false);
    window.setTimeout(() => burgerRef.current?.focus(), 80);
  }, []);

  useEffect(() => {
    if (!open) return;
    lockScroll();
    window.setTimeout(() => closeRef.current?.focus(), 120);

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        close();
        return;
      }
      if (event.key !== "Tab") return;

      const focusable = Array.from(
        menuRef.current?.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        ) ?? []
      );
      if (!focusable.length) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const current = document.activeElement;

      if (event.shiftKey && (current === first || current === menuRef.current)) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && current === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      unlockScroll();
    };
  }, [open, close]);

  const go = useCallback(
    (id: string) => {
      setOpen(false);
      window.setTimeout(() => navigateTo(id), open ? 320 : 0);
    },
    [open]
  );

  return (
    <>
      <header className={`nav ${scrolled ? "is-solid" : ""} ${open ? "is-open" : ""}`}>
        <div className="nav__inner shell">
          <a
            className="brand"
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              go("home");
            }}
          >
            <BeeMark className="brand__mark" />
            <span className="brand__type">
              <span className="brand__name">Pixel Bees</span>
              <span className="brand__sub">Photography</span>
            </span>
            <span className="sr-only"> — home</span>
          </a>

          <nav className="nav__links" aria-label="Primary">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                className={active === link.id ? "is-active" : ""}
                aria-current={active === link.id ? "true" : undefined}
                onClick={(e) => {
                  e.preventDefault();
                  go(link.id);
                }}
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="nav__actions">
            <a
              className="nav__cta"
              href="#enquire"
              onClick={(e) => {
                e.preventDefault();
                go("enquire");
              }}
            >
              <span>Enquire</span>
              <ArrowUpRight className="nav__cta-icon" />
            </a>
            <button
              type="button"
              ref={burgerRef}
              className="burger"
              aria-label={open ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-haspopup="dialog"
              onClick={() => setOpen((v) => !v)}
            >
              <span />
              <span />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            ref={menuRef}
            className="menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
            tabIndex={-1}
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.85, ease: EASE }}
            data-lenis-prevent
          >
            <div className="menu__glow" aria-hidden="true" />
            <div className="menu__bee" aria-hidden="true">
              <BeeIllustration />
            </div>

            <div className="menu__top shell">
              <span className="menu__label">Navigation</span>
              <button
                type="button"
                ref={closeRef}
                className="menu__close"
                onClick={close}
                aria-label="Close navigation menu"
              >
                <Close className="menu__close-icon" />
              </button>
            </div>

            <nav className="menu__nav shell" aria-label="Mobile">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    go(link.id);
                  }}
                  initial={{ opacity: 0, y: 26 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.22 + i * 0.055, duration: 0.6, ease: EASE }}
                >
                  <span className="menu__index">{String(i + 1).padStart(2, "0")}</span>
                  <span className="menu__word">{link.label}</span>
                  <ArrowUpRight className="menu__arrow" />
                </motion.a>
              ))}
            </nav>

            <div className="menu__foot shell">
              <div className="menu__contact">
                <span className="eyebrow">Studio</span>
                <p>
                  {site.city}, {site.region}
                  <br />
                  {site.country}
                </p>
              </div>
              <div className="menu__socials">
                <a href={site.instagram} target="_blank" rel="noopener noreferrer">
                  <Instagram className="menu__social-icon" /> Instagram
                </a>
                <WhatsAppLink className="menu__social-link" message={site.tagline}>
                  <WhatsApp className="menu__social-icon" /> WhatsApp
                </WhatsAppLink>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
