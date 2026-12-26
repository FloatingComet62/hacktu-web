import { TRACKS, SPONSORED_TRACKS } from "@/app/config";

export default function Tracks() {
  return (
    <section id="tracks" className="tracks-section" aria-labelledby="tracks-title">
      <div className="page-width site-section">
        <div className="tracks-layout">
          <h2 id="tracks-title" className="section-title">Tracks</h2>
          <div className="track-tiles" aria-hidden="true">
            <span className="scene-tile"><span>{"</>"}</span></span>
            <span className="scene-tile"><span>✦</span></span>
            <span className="scene-tile"><span>⌗</span></span>
          </div>
        </div>
        <div className="track-grid">
          {TRACKS.map((track) => (
            <article className="track-card" key={track.name}>
              <h3>{track.name}</h3>
              <p>{track.description}</p>
            </article>
          ))}
        </div>
        <h2 id="sponsored-tracks-title" className="section-title" style={{marginTop: "3rem", fontSize: "4rem"}}>
          Sponsor Tracks
        </h2>
        <div className="track-grid sponsored-track-grid">
          {SPONSORED_TRACKS.map((track) => (
            <article className="track-card sponsored-track-card" key={track.name}>
              <h3>
                <span className="sponsored-track-title">{track.name}</span>
                <span className="sponsor-tag sponsor-tag--sponsor">{track.sponsor}</span>
                <span className="sponsor-tag sponsor-tag--ppi">PPI Opportunity</span>
              </h3>
              <p>{track.description}</p>
              {track.attachments.length > 0 && (
                <div className="track-attachments">
                  {track.attachments.map(({ link, label }) => (
                    <a className="arcade-button arcade-button--small" href={link} target="_blank" rel="noreferrer" key={link}>
                      <span aria-hidden="true">↗</span>
                      {label}
                    </a>
                  ))}
                </div>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
