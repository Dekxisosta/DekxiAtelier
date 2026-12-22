/** Hand-drawn marks and stickers for the collage. All decorative: hidden from screen readers. */

/** Points of a starburst sticker, as an SVG polygon in a 200 x 200 box. */
function burst(spikes: number, inner: number) {
  return Array.from({ length: spikes * 2 }, (_, i) => {
    const r = i % 2 ? inner : 98;
    const a = (Math.PI * i) / spikes;
    return `${(100 + r * Math.sin(a)).toFixed(1)},${(100 - r * Math.cos(a)).toFixed(1)}`;
  }).join(" ");
}

export const Burst = ({ className, spikes = 14, inner = 74 }: { className?: string; spikes?: number; inner?: number }) => (
  <svg className={className} viewBox="0 0 200 200" aria-hidden="true">
    <polygon points={burst(spikes, inner)} fill="currentColor" />
  </svg>
);

/** Marker arrow pointing left, with a loop in its tail. */
export const MarkerArrow = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 160 70" fill="none" stroke="currentColor" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M10 50C50 44 92 30 122 14c14-7 32-10 28 0-5 12-34 20-52 20" />
    <path d="M34 26 10 50l32 12" />
  </svg>
);

/** Four-pointed star in a ring, stamped over the headline. */
export const StarStamp = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 80 80" aria-hidden="true">
    <circle cx="40" cy="40" r="37" fill="#fff" stroke="#141216" strokeWidth="3" />
    <path d="M46 16c0 14 4 20 16 22-13 3-19 8-26 26 1-15-4-20-18-22 14-3 21-9 28-26Z" fill="#141216" />
  </svg>
);

/** Die-cut squiggle: black line with a white sticker edge. */
export const Squiggle = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 120 60" fill="none" strokeLinecap="round" aria-hidden="true">
    <path d="M14 38C24 8 44 12 54 30s30 22 50-10" stroke="#fff" strokeWidth="22" />
    <path d="M14 38C24 8 44 12 54 30s30 22 50-10" stroke="#141216" strokeWidth="9" />
  </svg>
);

/** Two short yellow dashes, as if something just popped. */
export const Pop = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 90 80" aria-hidden="true">
    <g fill="#f6b73c" stroke="#141216" strokeWidth="3">
      <path d="m6 22 58 8-3 17-57-9z" />
      <path d="m30 4 46 22-7 13-46-20z" transform="translate(4 38) rotate(-4)" />
    </g>
  </svg>
);
