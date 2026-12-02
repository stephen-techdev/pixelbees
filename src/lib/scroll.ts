import Lenis from "lenis";

let lenis: Lenis | null = null;
let frame = 0;
let lockCount = 0;

const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export function initScroll() {
  if (lenis || prefersReducedMotion()) return;

  lenis = new Lenis({
    lerp: 0.09,
    smoothWheel: true,
    wheelMultiplier: 1,
    touchMultiplier: 1.3,
  });

  const raf = (time: number) => {
    lenis?.raf(time);
    frame = requestAnimationFrame(raf);
  };
  frame = requestAnimationFrame(raf);
}

export function destroyScroll() {
  cancelAnimationFrame(frame);
  lenis?.destroy();
  lenis = null;
}

export function scrollToSection(id: string) {
  const target = document.getElementById(id);
  if (!target) return;

  if (lenis) {
    lenis.scrollTo(target, {
      offset: -64,
      duration: 1.4,
      easing: (t) => 1 - Math.pow(1 - t, 4),
    });
    return;
  }

  const top = target.getBoundingClientRect().top + window.scrollY - 64;
  window.scrollTo({ top, behavior: prefersReducedMotion() ? "auto" : "smooth" });
}

export function lockScroll() {
  lockCount += 1;
  if (lockCount === 1) {
    lenis?.stop();
    document.body.classList.add("is-locked");
  }
}

export function unlockScroll() {
  lockCount = Math.max(0, lockCount - 1);
  if (lockCount === 0) {
    lenis?.start();
    document.body.classList.remove("is-locked");
  }
}

export function scrollToTop() {
  if (lenis) {
    lenis.scrollTo(0, {
      offset: 0,
      duration: 1.2,
      easing: (t) => 1 - Math.pow(1 - t, 3),
    });
    return;
  }
  window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? "auto" : "smooth" });
}
