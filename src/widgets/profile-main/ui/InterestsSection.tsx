const ORGS = [
  { name: "Café Camellia", logo: "/assets/logos/cafe-camellia.webp" },
  { name: "AWSSBG-UC", logo: "/assets/logos/chip.webp" },
  { name: "KNR Collective", logo: "/assets/logos/knr.webp" },
  { name: "Inkcord Creatives", logo: "/assets/logos/inkcord.webp" },
];

/** Roles worth the biggest stickers: what it is, and where. */
const HEADLINERS = [
  { role: "Chief Technology Officer", at: "AWSSBG UC" },
  { role: "Co-founder", at: "Inkcord Creatives" },
];

const TITLES = [
  "SDD Head",
  "SBD Head",
  "VGen Artist",
  "Roblox Developer",
  "Aspiring SWE",
  "Digital Art",
  "Character Design",
  "Game Development",
  "Open Source",
  "Freelance Artist",
  "Indie Games",
];

/** Organizations as button pins, titles as a pile of stickers. */
export default function InterestsSection() {
  return (
    <div className="titles">
      <section>
        <h3 className="titles__heading">Reporting for duty at</h3>
        <ul className="pins">
          {ORGS.map((org) => (
            <li className="pin" key={org.name}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={org.logo} width={160} height={160} alt="" draggable={false} />
              {org.name}
            </li>
          ))}
        </ul>
      </section>
      <section>
        <h3 className="titles__heading">Also answers to</h3>
        <ul className="tags">
          {HEADLINERS.map(({ role, at }) => (
            <li className="tag tag--big" key={role}>
              {role} <small>{at}</small>
            </li>
          ))}
          {TITLES.map((title) => (
            <li className="tag" key={title}>{title}</li>
          ))}
        </ul>
      </section>
    </div>
  );
}
