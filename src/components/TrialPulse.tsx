// "● Recruiting now" pulse. In Phase B pass the real number of recruiting
// trials (from the nightly ClinicalTrials.gov update). Never a made-up number.
export function TrialPulse({ count, place = "South Africa", className = "" }: { count?: number; place?: string; className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <span className="pulse-dot" aria-hidden="true" />
      {typeof count === "number" ? `${count.toLocaleString("en-ZA")} trials recruiting in ${place}` : "Recruiting now"}
    </span>
  );
}
