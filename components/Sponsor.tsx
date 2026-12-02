import { SPONSORS } from "@/app/config";

export default function Sponsor() {
  return (
    <section id="sponsor" className="page-width site-section" aria-labelledby="sponsors-title">
      <h2 id="sponsors-title" className="section-title">Sponsors</h2>
      <div className="sponsor-grid">
        {Object.entries(SPONSORS).map(([title, sponsors]) => (
          <div className="sponsor-card" key={title}>
            <h3>{title}</h3>
            {sponsors.map(({ link, name }) => (
              <a href={link} key={link}>
                {name} <span aria-hidden="true">↗</span>
              </a>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
