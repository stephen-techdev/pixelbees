import { packages, type FormatId, type PackageId } from "../data";
import { ArrowUpRight, WhatsApp } from "./Icons";
import { WhatsAppLink } from "./WhatsAppButton";
import { Reveal, SplitLines } from "./Reveal";
import { SectionMeta } from "./SectionMeta";

const formatByPackage: Record<PackageId, FormatId> = {
  standard: "Fashion & Editorial",
  premium: "Wedding Documentary",
  elite: "Fine Art Portraiture",
};

type PackagesProps = {
  onEnquire: (seed: { format: FormatId; pkg: PackageId }) => void;
};

export function Packages({ onEnquire }: PackagesProps) {
  return (
    <section id="packages" className="packages section section--dark" aria-labelledby="packages-title">
      <div className="shell">
        <Reveal>
          <SectionMeta index="04" label="Experiences & Packages" light />
        </Reveal>

        <div className="packages__head">
          <h2 id="packages-title" className="display packages__title">
            <SplitLines
              inView
              lines={[<>Three ways to</>, <em>tell your story.</em>]}
            />
          </h2>
          <Reveal className="packages__intro" delay={0.12}>
            <p>
              Not fixed menus, but starting points. Each tier can be shaped around your
              day, your scale and your archive. Every commission is quoted individually.
            </p>
          </Reveal>
        </div>

        <div className="packages__grid">
          {packages.map((pkg, i) => {
            const premium = pkg.id === "premium";
            return (
              <Reveal key={pkg.id} delay={0.08 * i} className={`pkg-wrap ${premium ? "pkg-wrap--premium" : ""}`}>
                <article className={`pkg ${premium ? "pkg--premium" : ""}`} aria-labelledby={`pkg-${pkg.id}`}>
                  {pkg.tag && <span className="pkg__tag">{pkg.tag}</span>}
                  <span className="pkg__ghost" aria-hidden="true">
                    {pkg.index}
                  </span>

                  <header className="pkg__head">
                    <span className="pkg__index">{pkg.index} / Tier</span>
                    <span className="pkg__tier">{pkg.tier}</span>
                  </header>

                  <div className="pkg__titleblock">
                    <h3 id={`pkg-${pkg.id}`} className="pkg__name">
                      {pkg.name}
                    </h3>
                    <p className="pkg__focus">{pkg.focus}</p>
                  </div>

                  <p className="pkg__summary">{pkg.summary}</p>

                  <ul className="pkg__list">
                    {pkg.features.map((feature) => (
                      <li key={feature}>
                        <span className="pkg__tick" aria-hidden="true" />
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <footer className="pkg__foot">
                    <div className="pkg__price">
                      <span>Investment</span>
                      <strong>On request</strong>
                    </div>
                    <div className="pkg__actions">
                      <button
                        type="button"
                        className={`pkg__cta ${premium ? "pkg__cta--dark" : ""}`}
                        onClick={() => onEnquire({ format: formatByPackage[pkg.id], pkg: pkg.id })}
                      >
                        Enquire
                        <ArrowUpRight className="pkg__cta-icon" />
                      </button>
                      <WhatsAppLink
                        className="pkg__wa"
                        message={`Hello Pixel Bees, I'd like to enquire about the ${pkg.name} package (${pkg.tier}). Could you share availability and next steps?`}
                        ariaLabel={`Enquire about the ${pkg.name} package on WhatsApp`}
                      >
                        <WhatsApp className="pkg__wa-icon" />
                        WhatsApp
                      </WhatsAppLink>
                    </div>
                  </footer>
                </article>
              </Reveal>
            );
          })}
        </div>

        <Reveal className="packages__note">
          <span className="packages__note-rule" aria-hidden="true" />
          <p>
            Pricing is intentionally not listed online. After a short conversation we
            send a tailored proposal — no online payments, no automated booking.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
