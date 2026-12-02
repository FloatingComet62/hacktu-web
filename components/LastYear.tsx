const stats = [
  { label: "Projects", value: "100+" },
  { label: "Hackers", value: "500+" },
  { label: "In prizes", value: "₹5 lakh+" },
];

export default function LastYear() {
  return (
    <section id="lastyear" className="last-year" aria-labelledby="last-year-title">
      <h2 id="last-year-title">Last year at HackTU</h2>
      <dl>
        {stats.map(({ label, value }) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
