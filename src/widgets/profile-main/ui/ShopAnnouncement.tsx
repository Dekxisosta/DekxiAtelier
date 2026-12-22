const SHOP_URL = "https://inkcordcreatives.etsy.com";

const CATEGORIES = [
  ["Business", "Tools & Kits"],
  ["Productivity", "& Wellness"],
];

/**
 * Announcement of Inkcord Creatives, the Etsy shop Dekxi runs with their sister.
 * The artwork is a vector copy of the shop's own Etsy banner; the text on top of it is real text.
 */
export default function ShopAnnouncement() {
  return (
    <section className="inkcord" aria-label="Inkcord Creatives, our Etsy shop">
      <h2 className="inkcord__name">
        <img className="inkcord__art" src="/assets/shop/inkcord-banner.svg" width={1709} height={459} alt="Inkcord Creatives" />
      </h2>
      <a className="inkcord__link" href={SHOP_URL} target="_blank" rel="noopener noreferrer">
        Shop now!
      </a>
      <ul className="inkcord__badges">
        {CATEGORIES.map(([first, second]) => (
          <li key={first}>
            {first} <br />
            {second}
          </li>
        ))}
      </ul>
    </section>
  );
}
