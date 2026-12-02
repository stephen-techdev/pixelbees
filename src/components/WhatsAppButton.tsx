import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";
import { WHATSAPP_DEFAULT_MESSAGE, whatsappHref } from "../config";
import { WhatsApp } from "./Icons";

/**
 * Fixed, bottom-right WhatsApp entry point.
 * Renders a safe non-link state until a real number is configured.
 */
export function WhatsAppButton() {
  const reduce = useReducedMotion();
  const href = whatsappHref();

  if (!href) {
    return (
      <div
        className="wa-float wa-float--idle"
        role="img"
        aria-label="WhatsApp contact is coming soon"
        title="WhatsApp number coming soon"
      >
        <WhatsApp className="wa-float__icon" />
        <span className="wa-float__tip" aria-hidden="true">
          WhatsApp number coming soon
        </span>
      </div>
    );
  }

  return (
    <motion.a
      className="wa-float"
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      initial={reduce ? false : { opacity: 0, scale: 0.6, y: 22 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ delay: 1.05, duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
      whileHover={reduce ? undefined : { scale: 1.06 }}
      whileTap={reduce ? undefined : { scale: 0.93 }}
    >
      <span className="wa-float__ring" aria-hidden="true" />
      <WhatsApp className="wa-float__icon" />
      <span className="wa-float__tip" aria-hidden="true">
        Chat with us on WhatsApp
      </span>
    </motion.a>
  );
}

type WhatsAppLinkProps = {
  children: ReactNode;
  className?: string;
  message?: string;
  ariaLabel?: string;
};

/**
 * Inline WhatsApp anchor that never renders a dead href while the number is
 * unconfigured.
 */
export function WhatsAppLink({
  children,
  className,
  message = WHATSAPP_DEFAULT_MESSAGE,
  ariaLabel,
}: WhatsAppLinkProps) {
  const href = whatsappHref(message);

  if (!href) {
    return (
      <span className={`${className ?? ""} is-unconfigured`} aria-disabled="true">
        {children}
      </span>
    );
  }

  return (
    <a
      className={className}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={ariaLabel}
    >
      {children}
    </a>
  );
}
