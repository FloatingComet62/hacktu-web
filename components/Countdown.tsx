export default function Countdown({ days, hours, minutes, seconds }: {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}) {
  const units = [
    ["Days", days],
    ["Hours", hours],
    ["Minutes", minutes],
    ["Seconds", seconds],
  ] as const;

  return (
    <dl className="countdown">
      {units.map(([label, value]) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd>{String(value).padStart(2, "0")}</dd>
        </div>
      ))}
    </dl>
  );
}
