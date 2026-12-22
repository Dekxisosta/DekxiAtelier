import { useId } from "react";

type Charm = { color: string; round?: boolean; mark?: string };

/** Each brand's flat colour and one-colour mark. */
const CHARMS: Record<string, Charm> = {
  Bluesky: { color: "#1f86fb", mark: "bluesky" },
  Twitter: { color: "#1c1b20", round: true, mark: "x" },
  FB: { color: "#1f6feb", round: true, mark: "facebook" },
  IG: { color: "#e8397f", mark: "instagram" },
  TikTok: { color: "#1c1b20", mark: "tiktok" },
  VGen: { color: "#b9f73e", round: true },
  LinkedIn: { color: "#0a66c2", mark: "linkedin" },
  GitHub: { color: "#2b3037", round: true, mark: "github" },
  YouTube: { color: "#f5222d", mark: "youtube" },
  Email: { color: "#f39a1f" },
  Spotify: { color: "#1db954", round: true, mark: "spotify" },
  Discord: { color: "#5865f2", mark: "discord" },
};

/** A flat, matte charm with a white edge, on a split ring. */
export default function Keychain({ label, icon }: { label: string; icon: string }) {
  const hole = useId();
  const charm = CHARMS[label] ?? { color: "#ff5c9a" };
  const mark = charm.mark ? `https://cdn.jsdelivr.net/npm/simple-icons@13.21.0/icons/${charm.mark}.svg` : icon;

  return (
    <svg className="keychain" viewBox="0 0 100 136" aria-hidden="true">
      {/* white plate, with a tab punched for the ring */}
      <mask id={hole}><rect width="100" height="136" fill="#fff" /><circle cx="50" cy="51" r="4.5" fill="#000" /></mask>
      <g className="keychain__edge" fill="#fff" mask={`url(#${hole})`}>
        <path d="M39 62V51a11 11 0 0 1 22 0v11Z" />
        <rect x="13" y="57" width="74" height="74" rx={charm.round ? 37 : 21} />
      </g>
      <g fill="none" stroke="#a9adb8">
        <circle cx="50" cy="19" r="14" strokeWidth="4" />
        <ellipse cx="50" cy="36" rx="3.6" ry="6" strokeWidth="2.6" />
        <ellipse cx="50" cy="46" rx="3.6" ry="6.4" strokeWidth="2.6" />
      </g>
      <rect x="18" y="62" width="64" height="64" rx={charm.round ? 32 : 16} fill={charm.color} />
      {label === "Email" ? (
        <path d="M33 82h34v25H33Zm.5 1L50 96l16.5-13" fill="none" stroke="#fff" strokeWidth="4.5" strokeLinejoin="round" />
      ) : charm.mark ? (
        <image href={mark} x="32" y="76" width="36" height="36" className="keychain__mark" />
      ) : (
        <image href={mark} x="24" y="68" width="52" height="52" />
      )}
    </svg>
  );
}
