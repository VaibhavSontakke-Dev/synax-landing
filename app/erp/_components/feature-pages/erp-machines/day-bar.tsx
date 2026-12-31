import { TONE, type Slices } from "./data";

/** One machine's day as coloured slices. */
export function DayBar({ day, label, className = "h-3" }: { day: Slices; label: string; className?: string }) {
  return (
    <div role="img" aria-label={label} className={`flex overflow-hidden rounded-full bg-white/10 ${className}`}>
      {day.map(([share, state], i) => (
        <span key={i} className={TONE[state].dot} style={{ width: `${share}%` }} />
      ))}
    </div>
  );
}
