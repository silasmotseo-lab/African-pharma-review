import Link from "next/link";

// Floating "pickup" icons over the kholofelo hero. Each one is a shortcut:
// tapping it searches for that condition. The gentle bob turns off for people
// who have "reduce motion" set on their device.

type Condition = { name: string; query: string; color: string; glyph: React.ReactNode };

const conditions: Condition[] = [
  {
    name: "Malaria",
    query: "malaria",
    color: "#b8623f",
    glyph: (
      // mosquito
      <g fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
        <ellipse cx="16" cy="17" rx="2.5" ry="6" fill="currentColor" stroke="none" />
        <circle cx="16" cy="9.5" r="2" fill="currentColor" stroke="none" />
        <path d="M16 8 L16 3" />
        <path d="M13.5 15 C8 10 6 12 7 14 C8 16 11 16 13.5 16.5" />
        <path d="M18.5 15 C24 10 26 12 25 14 C24 16 21 16 18.5 16.5" />
        <path d="M14 20 L10 25 M18 20 L22 25 M14 18 L9 20 M18 18 L23 20" />
      </g>
    ),
  },
  {
    name: "HIV/AIDS",
    query: "hiv",
    color: "#c62f3a",
    glyph: (
      // awareness ribbon
      <path
        d="M16 4c-3 0-5 2.2-5 5 0 2.6 1.6 5.1 3.4 7.7L8.5 26l3 1.6 4.5-7.3 4.5 7.3 3-1.6-5.9-9.3C19.4 14.1 21 11.6 21 9c0-2.8-2-5-5-5zm0 3c1.2 0 2 .9 2 2 0 1.4-.8 3-2 4.9-1.2-1.9-2-3.5-2-4.9 0-1.1.8-2 2-2z"
        fill="currentColor"
      />
    ),
  },
  {
    name: "Tuberculosis",
    query: "tuberculosis",
    color: "#2f6f8f",
    glyph: (
      // lungs
      <g fill="currentColor">
        <path d="M15 5h2v9l-2 1z" />
        <path d="M14 13c-1-4-3-6-5-6-3 0-5 6-5 12 0 4 2 6 5 6 3 0 5-2 5-5z" />
        <path d="M18 13c1-4 3-6 5-6 3 0 5 6 5 12 0 4-2 6-5 6-3 0-5-2-5-5z" />
      </g>
    ),
  },
  {
    name: "Diabetes",
    query: "diabetes",
    color: "#2b7bd6",
    glyph: (
      // blood drop
      <path d="M16 4c4 6 8 10.5 8 15a8 8 0 0 1-16 0c0-4.5 4-9 8-15z" fill="currentColor" />
    ),
  },
  {
    name: "Heart disease",
    query: "heart disease",
    color: "#d0463b",
    glyph: (
      <path d="M16 27S4 19.5 4 11.5C4 7.9 6.7 5 10 5c2.5 0 4.6 1.5 6 3.6C17.4 6.5 19.5 5 22 5c3.3 0 6 2.9 6 6.5C28 19.5 16 27 16 27z" fill="currentColor" />
    ),
  },
  {
    name: "Cancer",
    query: "cancer",
    color: "#7a4fb3",
    glyph: (
      // cell
      <g fill="currentColor">
        <circle cx="16" cy="16" r="7" />
        <circle cx="16" cy="16" r="2.5" fill="#fff" />
        <circle cx="16" cy="5" r="2" />
        <circle cx="16" cy="27" r="2" />
        <circle cx="5" cy="16" r="2" />
        <circle cx="27" cy="16" r="2" />
        <circle cx="8.2" cy="8.2" r="1.6" />
        <circle cx="23.8" cy="23.8" r="1.6" />
        <circle cx="23.8" cy="8.2" r="1.6" />
        <circle cx="8.2" cy="23.8" r="1.6" />
      </g>
    ),
  },
];

export function ConditionIcons({ label }: { label: string }) {
  return (
    <div>
      <p className="label mb-3 text-amber-200">{label}</p>
      <ul className="grid grid-cols-3 gap-x-2 gap-y-4 sm:gap-x-4">
        {conditions.map((c, i) => (
          <li key={c.query} className="flex justify-center">
            <Link
              href={`/kholofelo/find-a-trial?condition=${encodeURIComponent(c.query)}`}
              className="group flex flex-col items-center gap-2 rounded-2xl p-1 focus-visible:outline-2 focus-visible:outline-amber-200"
            >
              <span className="pickup" style={{ animationDelay: `${i * -0.45}s` }}>
                <span className="pickup-badge" style={{ color: c.color }}>
                  <svg viewBox="0 0 32 32" width="30" height="30" aria-hidden="true">
                    {c.glyph}
                  </svg>
                </span>
                <span className="pickup-shadow" aria-hidden="true" />
              </span>
              <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-white/90 group-hover:text-amber-200">
                {c.name}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
