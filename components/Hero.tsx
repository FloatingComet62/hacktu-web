import {
  HACKATHON_DATE_FMT,
  HACKATHON_DATE_NO_TIME,
  HACKATHON_VERSION,
  VENUE_CITY,
  VENUE_NAME,
} from "@/app/config";
import HeroRegistration from "./HeroRegistration";

const glyphs: Record<string, string[]> = {
  H: ["##..##", "##..##", "##..##", "######", "##..##", "##..##", "##..##"],
  A: ["..##..", ".####.", "##..##", "##..##", "######", "##..##", "##..##"],
  C: [".####.", "######", "##....", "##....", "##....", "######", ".####."],
  K: ["##..##", "##.##.", "####..", "###...", "####..", "##.##.", "##..##"],
  T: ["######", "######", "..##..", "..##..", "..##..", "..##..", "..##.."],
  U: ["##..##", "##..##", "##..##", "##..##", "##..##", "######", ".####."],
  "8": [".####.", "##..##", "##..##", ".####.", "##..##", "##..##", ".####."],
  ".": ["..", "..", "..", "..", "..", "##", "##"],
  "0": [".####.", "##..##", "##..##", "##..##", "##..##", "##..##", ".####."],
};

const tilePaths = [
  { side: "left", symbols: ["▦", "⌖", "⌘", "</>", "✦", "↗"] },
  { side: "right", symbols: ["✧", "≋", "⌁", "▤", "◇", "⌗"] },
];

function PixelWordmark({ title, label }: { title: string; label: string }) {
  return (
    <h1 id="hero-title" className="hero-title">
      <span className="sr-only">{label}</span>
      <span className="pixel-wordmark" aria-hidden="true">
        {Array.from(title.toUpperCase(), (character, index) => {
          const rows = glyphs[character];
          return rows ? (
            <span
              key={index}
              className="pixel-glyph"
              style={{ gridTemplateColumns: `repeat(${rows[0].length}, var(--pixel))` }}
            >
              {rows.flatMap((row, y) =>
                Array.from(row, (pixel, x) =>
                  pixel === "#" ? (
                    <span
                      key={`${x}-${y}`}
                      className="glyph-pixel"
                      data-top={rows[y - 1]?.[x] !== "#"}
                      data-left={row[x - 1] !== "#"}
                      style={{ gridColumn: x + 1, gridRow: y + 1 }}
                    />
                  ) : null,
                ),
              )}
            </span>
          ) : (
            <span key={index} className="pixel-space">{character}</span>
          );
        })}
      </span>
    </h1>
  );
}

export default function Hero() {
  const year = HACKATHON_DATE_NO_TIME.slice(0, 4);

  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-scene" aria-hidden="true">
        {tilePaths.map(({ side, symbols }) => (
          <div key={side} className={`tile-path tile-path--${side}`}>
            {symbols.map((symbol) => (
              <span className="scene-tile" key={symbol}><span>{symbol}</span></span>
            ))}
          </div>
        ))}
        <span className="pixel-cloud pixel-cloud--left" />
        <span className="pixel-cloud pixel-cloud--right" />
        <span className="pixel-spark pixel-spark--one" />
        <span className="pixel-spark pixel-spark--two" />
        <span className="pixel-spark pixel-spark--three" />
        <div className="scene-terrain">
          <span className="pixel-hill pixel-hill--left" />
          <span className="pixel-hill pixel-hill--right" />
        </div>
      </div>

      <div className="hero-content">
        <p className="hero-organizer">
          Creative Computing Society <span>presents</span>
        </p>
        <PixelWordmark
          title={`HackTU ${HACKATHON_VERSION}.0`}
          label={`HackTU ${HACKATHON_VERSION}.0: MLH Official Hackathon, ${HACKATHON_DATE_FMT} ${year}, ${VENUE_NAME}, ${VENUE_CITY}`}
        />
        <div className="date-ticket">
          <div className="date-ticket-face">
            <span aria-hidden="true">◆</span>
            <time dateTime={HACKATHON_DATE_NO_TIME}>{HACKATHON_DATE_FMT}, {year}</time>
            <span aria-hidden="true">◆</span>
          </div>
        </div>
        <div className="hero-details">
          <p className="hero-location">Thapar Institute of Engineering and Technology, Patiala</p>
          <p className="hero-affiliation">MLH Official Hackathon</p>
        </div>
        <HeroRegistration />
      </div>
    </section>
  );
}
