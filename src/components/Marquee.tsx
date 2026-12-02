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
        {items.map((item) => (
          <span className="marquee__item" key={item}>
            {item}
            <Sparkle className="marquee__spark" />
          </span>
        ))}
      </div>
    </div>
  );
}
