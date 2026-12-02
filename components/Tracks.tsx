export default function Tracks() {
  return (
    <section id="tracks" className="tracks-section" aria-labelledby="tracks-title">
      <div className="page-width site-section tracks-layout">
        <div>
          <h2 id="tracks-title" className="section-title">Tracks</h2>
          <p>Track announcements are coming soon.</p>
        </div>
        <div className="track-tiles" aria-hidden="true">
          <span className="scene-tile"><span>{"</>"}</span></span>
          <span className="scene-tile"><span>✦</span></span>
          <span className="scene-tile"><span>⌗</span></span>
        </div>
      </div>
    </section>
  );
}
