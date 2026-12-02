import { useId } from "react";

type BeeIllustrationProps = {
  className?: string;
  /** When supplied the illustration is exposed to assistive tech. */
  label?: string;
};

/**
 * Original Pixel Bees illustration: a champagne-linework honey bee with
 * translucent, independently fluttering wings. Decorative by default.
 */
export function BeeIllustration({ className, label }: BeeIllustrationProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const body = `bee-body-${uid}`;
  const gold = `bee-gold-${uid}`;
  const wing = `bee-wing-${uid}`;
  const clip = `bee-clip-${uid}`;
  const glow = `bee-glow-${uid}`;

  return (
    <svg
      viewBox="0 0 260 220"
      className={className}
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : "true"}
      focusable="false"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id={body} x1="0" y1="0" x2="0.9" y2="1">
          <stop offset="0" stopColor="#F8EED8" />
          <stop offset="0.42" stopColor="#D9C29A" />
          <stop offset="0.72" stopColor="#C6AA80" />
          <stop offset="1" stopColor="#8A6B43" />
        </linearGradient>
        <linearGradient id={gold} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#F5F1E9" />
          <stop offset="0.5" stopColor="#C6AA80" />
          <stop offset="1" stopColor="#9C7B4E" />
        </linearGradient>
        <linearGradient id={wing} x1="0" y1="1" x2="0.7" y2="0">
          <stop offset="0" stopColor="#F5F1E9" stopOpacity="0.06" />
          <stop offset="0.5" stopColor="#F5F1E9" stopOpacity="0.3" />
          <stop offset="1" stopColor="#E8D8BB" stopOpacity="0.6" />
        </linearGradient>
        <clipPath id={clip}>
          <ellipse cx="154" cy="118" rx="51" ry="32" transform="rotate(-8 154 118)" />
        </clipPath>
        <filter id={glow} x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur stdDeviation="9" />
        </filter>
      </defs>

      <ellipse
        cx="140"
        cy="186"
        rx="82"
        ry="13"
        fill="#C6AA80"
        opacity="0.16"
        filter={`url(#${glow})`}
      />

      <g className="bee__float">
        {/* Far wing */}
        <g className="bee__wing bee__wing--far">
          <path
            d="M103 91C86 61 92 24 118 15c20-7 38 12 34 34-4 23-27 39-49 42Z"
            fill={`url(#${wing})`}
            stroke="#E4D3B3"
            strokeWidth="1"
            strokeOpacity="0.7"
          />
          <path
            d="M106 89C100 63 105 36 120 24M114 88c-1-19 3-39 14-52M124 86c1-13 7-25 17-33"
            fill="none"
            stroke="#F5F1E9"
            strokeWidth="0.7"
            strokeOpacity="0.35"
          />
        </g>

        {/* Near wing */}
        <g className="bee__wing bee__wing--near">
          <path
            d="M108 97c14-32 44-60 72-57 19 3 20 25 4 40-17 16-50 22-76 17Z"
            fill={`url(#${wing})`}
            stroke="#F5F1E9"
            strokeWidth="1.1"
            strokeOpacity="0.55"
          />
          <path
            d="M116 94c17-25 41-43 62-45M128 91c13-19 30-33 47-37M142 88c10-13 21-22 33-25"
            fill="none"
            stroke="#F5F1E9"
            strokeWidth="0.7"
            strokeOpacity="0.35"
          />
        </g>

        {/* Legs */}
        <g
          fill="none"
          stroke="#B9966A"
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeOpacity="0.9"
        >
          <path d="M90 120c-5 12-13 20-25 24" />
          <path d="M104 130c-2 13-8 23-18 29" />
          <path d="M126 135c3 13 1 23-5 31" />
          <path d="M150 137c6 11 7 20 5 29" />
          <path d="M174 132c8 10 13 17 15 25" />
        </g>

        {/* Stinger */}
        <path
          d="M203 122c9 1 15 4 18 8-5 3-12 5-20 4Z"
          fill="#3A2C1B"
          opacity="0.9"
        />

        {/* Abdomen */}
        <ellipse
          cx="154"
          cy="118"
          rx="51"
          ry="32"
          transform="rotate(-8 154 118)"
          fill={`url(#${body})`}
        />

        {/* Stripes, clipped to the abdomen */}
        <g clipPath={`url(#${clip})`} opacity="0.86">
          <rect x="132" y="78" width="10" height="82" rx="5" fill="#211A12" transform="rotate(-8 154 118)" />
          <rect x="154" y="78" width="11" height="82" rx="5" fill="#211A12" transform="rotate(-8 154 118)" />
          <rect x="177" y="78" width="9" height="82" rx="4.5" fill="#211A12" transform="rotate(-8 154 118)" />
        </g>
        <ellipse
          cx="142"
          cy="103"
          rx="36"
          ry="10"
          transform="rotate(-12 142 103)"
          fill="#FFF6E3"
          opacity="0.32"
        />

        {/* Thorax */}
        <circle cx="104" cy="108" r="25" fill={`url(#${gold})`} />
        <path
          d="M86 95c7-10 21-14 33-9"
          fill="none"
          stroke="#FBF3E2"
          strokeWidth="1.4"
          strokeOpacity="0.55"
          strokeLinecap="round"
        />
        <circle cx="104" cy="108" r="25" fill="none" stroke="#7A5C34" strokeOpacity="0.28" />

        {/* Head */}
        <circle cx="71" cy="97" r="16" fill={`url(#${gold})`} />
        <ellipse cx="66" cy="93" rx="4.4" ry="5.6" fill="#1B1610" opacity="0.88" />
        <circle cx="64.6" cy="91.4" r="1.2" fill="#F5F1E9" opacity="0.85" />
        <path
          d="M63 87c-8-9-16-12-24-11M66 84c-4-10-2-18 3-24"
          fill="none"
          stroke="#C6AA80"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <circle cx="38.6" cy="76" r="2" fill="#C6AA80" />
        <circle cx="69.4" cy="59" r="2" fill="#C6AA80" />

        {/* Wing roots / accents */}
        <path
          d="M101 88c5-4 11-6 17-6"
          fill="none"
          stroke="#FBF3E2"
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeOpacity="0.6"
        />

        {/* Gold flecks of pollen */}
        <g className="bee__spark bee__spark--a" fill="#E8D6B4">
          <circle cx="216" cy="78" r="2.2" />
          <circle cx="231" cy="94" r="1.5" />
          <circle cx="205" cy="52" r="1.4" />
        </g>
        <g className="bee__spark bee__spark--b" fill="#C6AA80">
          <circle cx="44" cy="132" r="1.7" />
          <circle cx="28" cy="116" r="1.2" />
          <circle cx="58" cy="154" r="1.1" />
        </g>
      </g>
    </svg>
  );
}
