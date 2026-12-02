import { Sparkle } from "./Icons";

const items = [
  "Fashion & Editorial",
  "Wedding Documentary",
  "Fine Art Portraiture",
  "Creative Studio Shoots",
  "Destination Commissions",
];

export function Marquee() {
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee__track">
        {[0, 1].map((copy) => (
          <div className="marquee__group" key={copy}>
            {items.map((item) => (
              <span className="marquee__item" key={`${copy}-${item}`}>
                {item}
                <Sparkle className="marquee__spark" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
