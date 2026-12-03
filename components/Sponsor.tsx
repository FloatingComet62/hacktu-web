import Image from "next/image";
import { SPONSORS } from "@/app/config";

export default function Sponsor() {
  return (
    <section id="sponsor" className="page-width site-section" aria-labelledby="sponsors-title">
      <h2 id="sponsors-title" className="section-title">Sponsors</h2>
      <div className="sponsor-grid">
        {Object.entries(SPONSORS).map(([title, sponsors]) => (
          <div className="sponsor-card" key={title}>
            <h3>{title}</h3>
            {sponsors.map(({ link, name, logo, width, height, alt, symbolOnly }) => (
              <a className="sponsor-link" href={link} key={link}>
                <Image
                  className={symbolOnly ? "sponsor-logo sponsor-logo--symbol" : "sponsor-logo"}
                  src={logo}
                  width={width}
                  height={height}
                  alt={symbolOnly ? "" : alt ?? name}
                  sizes="192px"
                />
                {symbolOnly && <span>{name}</span>}
                <span className="sponsor-arrow" aria-hidden="true">↗</span>
              </a>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
