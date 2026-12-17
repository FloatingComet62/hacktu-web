import { TIMELINE } from "@/app/config";

const DATE_OPTS: Intl.DateTimeFormatOptions = {
  month: "short",
  day: "numeric",
  year: "numeric",
  timeZone: "UTC",
};

function formatRange(start: Date, end: Date) {
  const from = start.toLocaleDateString("en-US", DATE_OPTS);
  if (start.getTime() === end.getTime()) return from;
  return `${from} – ${end.toLocaleDateString("en-US", DATE_OPTS)}`;
}

export default function Timeline() {
  return (
    <section id="timeline" className="timeline-section" aria-labelledby="timeline-title">
      <div className="page-width site-section">
        <h2 id="timeline-title" className="section-title">Timeline</h2>
        <ol className="timeline-list">
          {TIMELINE.map((item) => (
            <li className="timeline-item" key={item.title}>
              <span className="timeline-node" aria-hidden="true" />
              <article className="timeline-card">
                <h3>
                  {item.title}
                  <time className="timeline-date" dateTime={item.start_date.toISOString()}>
                    {formatRange(item.start_date, item.end_date)}
                  </time>
                </h3>
                <p>{item.description}</p>
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}