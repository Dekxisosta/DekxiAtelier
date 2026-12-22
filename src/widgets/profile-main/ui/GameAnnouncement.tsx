/**
 * Announcement of Sonderfeld. The backdrop, the anomaly (4 frames, stacked) and Hanna (25 frames, in a row)
 * share one pixel grid; game.css sets how large a pixel is with --px.
 */
export default function GameAnnouncement() {
  return (
    <section className="game" aria-labelledby="game-title">
      <div
        className="game__scene"
        role="img"
        aria-label="Pixel art of Hanna Fischer among farm plots, tools and a red tractor in a glass garden dome at night, with a giant masked anomaly arching overhead and smaller ones in the crops"
      >
        <div className="game__anomaly" />
        <div className="game__hanna" />
      </div>
      <h2 className="game__title" id="game-title">Coming soon...</h2>
    </section>
  );
}
