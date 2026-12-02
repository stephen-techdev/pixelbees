import { site, waLink } from "../data";
import { scrollToSection } from "../lib/scroll";
import { ArrowRight, ArrowUpRight, Instagram, WhatsApp } from "./Icons";
import { Reveal, SplitLines } from "./Reveal";
import { SectionMeta } from "./SectionMeta";

export function Contact() {
  return (
    <section id="contact" className="contact section section--dark" aria-labelledby="contact-title">
      <div className="contact__media" aria-hidden="true">
        <img src="/images/contact.webp" alt="" loading="lazy" decoding="async" />
      </div>
      <div className="contact__shade" aria-hidden="true" />

      <div className="shell contact__inner">
        <Reveal>
          <SectionMeta index="07" label="Contact" light />
        </Reveal>

        <div className="contact__head">
          <h2 id="contact-title" className="display contact__title">
            <SplitLines
              inView
              lines={[<>Let&apos;s create</>, <>something</>, <em>timeless.</em>]}
            />
          </h2>

          <Reveal className="contact__aside" delay={0.15}>
            <p>
              A wedding, a campaign, a portrait, or an idea still taking shape — tell us
              where it begins.
            </p>
            <div className="contact__aside-actions">
              <a
                className="btn btn--champagne"
                href={waLink(
                  "Hello Pixel Bees, I'd like to enquire about a photography commission. Could you share availability and next steps?"
                )}
                target="_blank"
                rel="noopener noreferrer"
              >
                <WhatsApp className="btn__icon btn__icon--left" />
                WhatsApp the studio
              </a>
              <button
                type="button"
                className="btn btn--ghost"
                onClick={() => scrollToSection("enquire")}
              >
                Start an enquiry
                <ArrowRight className="btn__icon" />
              </button>
            </div>
          </Reveal>
        </div>

        <div className="contact__grid">
          <div className="contact__cell">
            <span className="contact__label">Studio</span>
            <p>
              {site.city}, {site.region}
              <br />
              {site.country}
            </p>
            <span className="contact__small">By appointment · travelling worldwide</span>
          </div>

          <div className="contact__cell">
            <span className="contact__label">WhatsApp</span>
            <a href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noopener noreferrer">
              {site.whatsappDisplay}
              <ArrowUpRight className="contact__link-icon" />
            </a>
            <span className="contact__small">{site.hours}</span>
          </div>

          <div className="contact__cell">
            <span className="contact__label">Instagram</span>
            <a href={site.instagram} target="_blank" rel="noopener noreferrer">
              {site.instagramHandle}
              <ArrowUpRight className="contact__link-icon" />
            </a>
            <span className="contact__small">Process, outtakes &amp; new work</span>
          </div>

          <div className="contact__cell contact__cell--mark">
            <Instagram className="contact__mark" />
            <span className="contact__small">Emotion, framed in light</span>
          </div>
        </div>

        <div className="contact__foot">
          <span>11.6643° N · 78.1460° E</span>
          <span>Est. {site.established}</span>
          <span>Fine art · Fashion · Documentary</span>
        </div>
      </div>
    </section>
  );
}
