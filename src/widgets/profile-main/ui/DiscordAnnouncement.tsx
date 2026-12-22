const INVITE_URL = "https://discord.gg/TDM7Xvt76D";

/** Invitation to Café Camellia, Dekxi's Discord server. */
export default function DiscordAnnouncement() {
  return (
    <section className="cafe" aria-labelledby="cafe-title">
      <img className="cafe__emblem" src="/assets/discord/emblem.webp" width={800} height={800} alt="Round green café emblem with Japanese lettering" />
      <div className="cafe__text">
        <p className="cafe__kicker">Discord server</p>
        <h2 className="cafe__title" id="cafe-title">Café Camellia</h2>
        <a className="cafe__link" href={INVITE_URL} target="_blank" rel="noopener noreferrer">
          Come on in!
        </a>
      </div>
    </section>
  );
}
