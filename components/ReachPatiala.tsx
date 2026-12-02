export default function ReachPatiala() {
  return (
    <section className="venue-section" aria-labelledby="venue-title">
      <div className="page-width site-section venue-layout">
        <div>
          <h2 id="venue-title" className="section-title">Getting here</h2>
          <p>Thapar Institute of Engineering and Technology, Patiala</p>
        </div>
        {/* A full navigation lets the Devfolio SDK initialize again when visitors go back. */}
        <a className="arcade-button" href="/reach_patiala">
          Directions to Patiala <span aria-hidden="true">→</span>
        </a>
      </div>
    </section>
  );
}
