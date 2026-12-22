import { PRIZES, PRIZES_NOTE, PPI_NOTE } from "@/app/config";

const PODIUM_PLACES = ["first", "second", "third"] as const;

export default function Prizes() {
  return (
    <section id="prizes" className="prizes-section" aria-labelledby="prizes-title">
      <div className="page-width site-section">
        <div className="prizes-layout">
          <h2 id="prizes-title" className="section-title">Cash Prizes</h2>
          <div className="prize-tiles" aria-hidden="true">
            <span className="scene-tile"><span>{"♛"}</span></span>
            <span className="scene-tile"><span>{"★"}</span></span>
            <span className="scene-tile"><span>{"✦"}</span></span>
          </div>
        </div>
        <div className="podium">
          {PRIZES.slice(0, 3).map((prize, index) => (
            <article className={`prize-card podium-card podium-card--${PODIUM_PLACES[index]}`} key={prize.name}>
              <h3>{prize.name}</h3>
              <p className="prize-amount">{prize.amount}</p>
            </article>
          ))}
        </div>
        <div className="prize-grid">
          {PRIZES.slice(3).map((prize) => (
            <article className="prize-card" key={prize.name}>
              <h3>{prize.name}</h3>
              <p className="prize-amount">{prize.amount}</p>
            </article>
          ))}
        </div>
        {/* {PRIZES_NOTE.length > 0 && <p className="prizes-note">{PRIZES_NOTE}</p>} */}
        {/* {PPI_NOTE.length > 0 && <p className="prizes-note">{PPI_NOTE}</p>} */}
        
        <div className="ppi-note">
        <article className="prize-card" key={"ppi_note"}>
              <h3>{"Pre-placement Interview"}</h3>
              <p className="prize-amount">{"Howa Co., Ltd. is offering PPI Opportunity to the participants"}</p>
            </article>
            </div>
        {PRIZES_NOTE.length > 0 && (
  <p className="prizes-note">{PRIZES_NOTE}</p>
)}
      </div>
    </section>
  );
}
