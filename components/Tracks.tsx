import { TRACKS } from "@/app/config";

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
      </div>
    </section>
  );
}
