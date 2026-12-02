import { categories, navLinks, site } from "../data";
import { scrollToSection } from "../lib/scroll";
import { ArrowUpRight, BeeMark, ChevronUp, Instagram, WhatsApp } from "./Icons";
import { WhatsAppLink } from "./WhatsAppButton";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer" role="contentinfo">
      <div className="footer__topline" aria-hidden="true" />

      <div className="footer__word" aria-hidden="true">
        <span>Pixelbees</span>
      </div>

      <div className="shell footer__inner">
        <div className="footer__brand">
          <a
            href="#home"
            className="brand brand--footer"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection("home");
            }}
          >
            <BeeMark className="brand__mark" />
            <span className="brand__type">
              <span className="brand__name">Pixelbees</span>
              <span className="brand__sub">Photography</span>
            </span>
            <span className="sr-only"> — back to top</span>
          </a>
          <p className="footer__tagline">
            A small studio for large feelings.
            <br />
            {site.tagline}
          </p>
          <p className="footer__studio">
            {site.city}, {site.region}
            <br />
            {site.country}
          </p>
        </div>

        <nav className="footer__nav" aria-label="Footer — studio">
          <h3>Studio</h3>
          <ul>
            {navLinks.map((link) => (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(link.id);
                  }}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <nav className="footer__nav" aria-label="Footer — practice">
          <h3>Practice</h3>
          <ul>
            {categories
              .filter((c) => c.id !== "all")
              .map((cat) => (
                <li key={cat.id}>
                  <a
                    href="#portfolio"
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection("portfolio");
                    }}
                  >
                    {cat.label}
                  </a>
                </li>
              ))}
          </ul>
        </nav>

        <div className="footer__connect">
          <h3>Connect</h3>
          <ul>
            <li>
              <WhatsAppLink
                className="footer__wa-link"
                message="Hello Pixel Bees, I'd like to enquire about a photography session."
                ariaLabel={`Message ${site.fullName} on WhatsApp at ${site.whatsappDisplay}`}
              >
                <WhatsApp className="footer__icon" />
                {site.whatsappDisplay}
              </WhatsAppLink>
            </li>
            <li>
              <a href={site.instagram} target="_blank" rel="noopener noreferrer">
                <Instagram className="footer__icon" />
                Instagram
                <ArrowUpRight className="footer__ext" />
              </a>
            </li>
          </ul>
          <p className="footer__hours">{site.hours}</p>
          <p className="footer__hours">Enquiries answered personally · no automated booking</p>
        </div>
      </div>

      <div className="shell footer__bottom">
        <p>© {year} {site.fullName}. All rights reserved.</p>
        <p className="footer__credit">Photography by the studio · Site crafted with intention</p>
        <button
          type="button"
          className="footer__top"
          onClick={() => scrollToSection("home")}
          aria-label="Back to top"
        >
          Back to top
          <ChevronUp className="footer__top-icon" />
        </button>
      </div>
    </footer>
  );
}
