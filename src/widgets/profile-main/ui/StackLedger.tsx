import { TECH_STACK, DEVICON } from "@entities/profile";
import { EXTRA_CHIPS } from "./TechChips";

type Item = { name: string; src: string };

const ITEMS: Item[] = [
  ...TECH_STACK.map(([slug, name]) => ({ name, src: DEVICON(slug) })),
  ...EXTRA_CHIPS.map(({ src, alt }) => ({ name: alt, src })),
];

/** Bags of the inventory. Anything not listed here lands in the last one. */
const BAGS: { name: string; what: string; holds: string[] }[] = [
  { name: "Spellbook", what: "Languages", holds: ["HTML5", "CSS3", "SCSS", "JavaScript", "TypeScript", "Python", "Lua", "Java", "C#", "Rust", "PHP", "PowerShell"] },
  { name: "Armor", what: "Frameworks", holds: ["React", "Next.js", "Astro", "Vite", "Tailwind", "Bootstrap", "Node.js", "Express", "Tauri", "Spring Boot", "Laravel"] },
  { name: "Vault", what: "Databases", holds: ["PostgreSQL", "MySQL", "SQLite", "MongoDB", "Supabase"] },
  { name: "Toolbelt", what: "Everyday tools", holds: [] },
];
const PACKED = new Set(BAGS.flatMap((bag) => bag.holds));

/** The tech stack as a game inventory: one tag per tool, sorted into bags. */
export default function StackLedger() {
  return (
    <div className="inventory">
      {BAGS.map((bag, i) => {
        const items = ITEMS.filter(({ name }) => (i === BAGS.length - 1 ? !PACKED.has(name) : bag.holds.includes(name)));
        return (
          <section className="bag" key={bag.name}>
            <h3 className="bag__name">{bag.name} <small>{bag.what}</small></h3>
            <ul className="bag__slots">
              {items.map(({ name, src }) => (
                <li className="slot" key={name}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={src} width={16} height={16} alt="" loading="lazy" />
                  {name}
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </div>
  );
}
