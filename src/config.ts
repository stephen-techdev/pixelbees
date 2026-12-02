/**
 * Single source of truth for WhatsApp.
 *
 * To activate the enquiry channel, set WHATSAPP_NUMBER to the studio number in
 * international format, digits only (country code first, no "+" or spaces).
 * Example: "919345125667".
 *
 * Until a real number is supplied, keep the placeholder below. Every CTA then
 * renders a graceful "coming soon" state instead of a broken wa.me link.
 */
export const WHATSAPP_NUMBER = "919345125667";

/** ImageKit CDN endpoint */
export const IMAGEKIT_URL_ENDPOINT = "https://ik.imagekit.io/7dggkgq8v";

/**
 * Builds a full ImageKit CDN URL for a media-library path.
 *
 * The leading slash matters: the endpoint has no trailing slash, so
 * `${endpoint}${path}` produced `.../7dggkgq8vwedding-02.webp`, which 404s.
 * Normalise both sides so callers can pass "file.webp" or "/file.webp".
 */
export function imageKitUrl(path: string): string {
  const cleanPath = path.replace(/^\/+/, "");
  return `${IMAGEKIT_URL_ENDPOINT.replace(/\/+$/, "")}/${cleanPath}`;
}

/** Human-readable version shown on the website. */
export const WHATSAPP_DISPLAY = "+91 93451 25667";

/** Placeholder used when no number has been supplied yet. */
export const WHATSAPP_PLACEHOLDER = "YOUR_WHATSAPP_NUMBER";

/** Default message opened with the floating button. */
export const WHATSAPP_DEFAULT_MESSAGE =
  "Hello Pixel Bees, I'd like to enquire about a photography commission.";

const normalise = (value: string) => value.replace(/[^\d]/g, "");

export const isWhatsAppConfigured = (): boolean => {
  const digits = normalise(WHATSAPP_NUMBER);
  return digits.length >= 8 && digits !== normalise(WHATSAPP_PLACEHOLDER);
};

/**
 * Builds a safe wa.me URL. Returns null while the number is unconfigured so
 * callers can render a non-link state rather than a broken anchor.
 */
export const whatsappHref = (message = WHATSAPP_DEFAULT_MESSAGE): string | null => {
  if (!isWhatsAppConfigured()) return null;
  return `https://wa.me/${normalise(WHATSAPP_NUMBER)}?text=${encodeURIComponent(message)}`;
};
