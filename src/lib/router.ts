import { scrollToSection } from "./scroll";

export type Route = "home" | "collections";

/** Sections that live on the dedicated collections page. */
export const COLLECTION_IDS = ["portfolio", "experience", "testimonials"] as const;

const collectionSet = new Set<string>(COLLECTION_IDS);

export function routeFor(id: string): Route {
  return collectionSet.has(id) ? "collections" : "home";
}

export function routeFromHash(hash: string = window.location.hash): Route {
  return routeFor(hash.replace(/^#\/?/, ""));
}

/**
 * Navigate to a section, switching between the home page and the collections
 * page when needed. The hash keeps the location shareable and the browser's
 * back button working.
 */
export function navigateTo(id: string) {
  const clean = id.replace(/^#\/?/, "") || "home";
  const nextHash = `#${clean}`;

  if (window.location.hash === nextHash) {
    scrollToSection(clean);
    return;
  }

  window.location.hash = clean;
}
