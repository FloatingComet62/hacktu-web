import type { Metadata } from "next";
import { VENUE_CITY, VENUE_NAME } from "../config";

export const metadata: Metadata = {
  title: `Getting to ${VENUE_CITY} by train, road and air`,
  description: `How to reach ${VENUE_NAME}, ${VENUE_CITY} for HackTU: nearest railway station and airport, bus and cab options, approximate fares and travel times from Delhi, Chandigarh and Ambala.`,
  alternates: { canonical: "/reach_patiala" },
};

export default function ReachPatialaPage() {
  return (
    <main className="travel-page">
      <header className="travel-header">
        <div className="page-width">
          {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- Devfolio's SDK needs a fresh document to initialize. */}
          <a className="arcade-button arcade-button--small" href="/">
            <span aria-hidden="true">←</span> Back to HackTU
          </a>
          <h1 className="section-title">Getting to Patiala</h1>
          <p>Thapar Institute of Engineering and Technology, Patiala</p>
        </div>
      </header>

      <div className="page-width site-section travel-guide">
        <p>Fares and travel times are approximate and may vary by date and time.</p>

        <section className="travel-card" aria-labelledby="travel-train">
          <h2 id="travel-train">By train</h2>
          <p>The nearest railway station is Patiala Junction. The campus is 5.7 km from the station, and an autorickshaw costs about ₹50–100.</p>
          <h3>From major railway stations</h3>
          <ul>
            <li><strong>Ambala Junction.</strong> Ambala offers the best connectivity if you cannot get a train directly to Patiala.</li>
            <li><strong>Rajpura Junction.</strong> Rajpura is closer to campus (30 km), with fewer train options. A cab costs about ₹700–1,000 and takes 45 minutes.</li>
            <li><strong>New Delhi.</strong> Board a train to Patiala or to a nearby station such as Ambala. The journey takes approximately five hours.</li>
            <li><strong>Chandigarh.</strong> Take a direct or connecting train to Patiala Junction. The journey takes around two hours.</li>
          </ul>
        </section>

        <section className="travel-card" aria-labelledby="travel-road">
          <h2 id="travel-road">By road</h2>
          <p>Punjab Roadways and private operators run buses to Patiala from cities across North India, including Delhi, Chandigarh, and Amritsar.</p>
          <ul>
            <li><strong>Ambala (70 km).</strong> Buses start around 5:00 a.m. and cost approximately ₹80 for the two-hour trip. A cab costs about ₹1,100–1,500 and takes roughly 1.5 hours.</li>
            <li><strong>Chandigarh (70 km).</strong> Buses depart from ISBT Sector 43. The trip takes approximately two hours and costs ₹120–150, depending on the bus. A cab costs about ₹1,000–1,400 and takes around 1.5 hours.</li>
            <li><strong>Delhi (250 km).</strong> Direct buses depart from ISBT Kashmere Gate starting around 5:30 a.m. Ordinary buses cost ₹340–450 and AC Volvo buses cost around ₹720. The trip takes about six hours. A cab via NH44 and NH7 costs ₹3,000–4,000 and takes around 4.5–5 hours.</li>
          </ul>
          <p>From Patiala Bus Stand, the campus is around 11 km away. A shared autorickshaw costs about ₹50 per person, or around ₹200 if you are traveling alone. Fares can increase for bookings made in advance or after midnight.</p>
        </section>

        <section className="travel-card" aria-labelledby="travel-air">
          <h2 id="travel-air">By air</h2>
          <p>Chandigarh International Airport is the closest airport, about 70 km from the venue. A prepaid taxi or private cab takes approximately 1.5 hours. You can also continue to Patiala by train or bus from Chandigarh.</p>
        </section>
      </div>
    </main>
  );
}
