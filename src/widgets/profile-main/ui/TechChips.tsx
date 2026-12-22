import { TECH_STACK, DEVICON, INVERTED } from "@entities/profile";

export const EXTRA_CHIPS: { src: string; alt: string; invert?: boolean }[] = [
  { src: "https://railway.app/brand/logo-light.png", alt: "Railway" },
  {
    src: "https://devforum-uploads.s3.dualstack.us-east-2.amazonaws.com/uploads/original/4X/5/2/b/52bce3b02f6c5dddf9dfd5390fa00a9b2be6fa38.png",
    alt: "Roblox Studio",
  },
];

function ChipSet() {
  return (
    <>
      {TECH_STACK.map(([slug, alt]) => (
        <div className="tech-chip" key={slug}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={DEVICON(slug)}
            alt={alt}
            style={INVERTED.has(slug) ? { filter: "invert(1) opacity(0.85)" } : undefined}
          />
        </div>
      ))}
      {EXTRA_CHIPS.map(({ src, alt, invert }) => (
        <div className="tech-chip" key={alt}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={src}
            alt={alt}
            style={invert ? { filter: "invert(1) opacity(0.85)" } : undefined}
          />
        </div>
      ))}
    </>
  );
}

export default function TechChips() {
  // Two identical sets so translateX(-50%) loops seamlessly
  return (
    <>
      <ChipSet />
      <ChipSet />
    </>
  );
}
