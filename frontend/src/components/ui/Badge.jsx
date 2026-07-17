const TONE_CLASSES = {
  neutral: "bg-surface-raised text-ink2 border-line",
  signal: "bg-signal-soft text-signal border-signal/30",
  ok: "bg-ok/10 text-ok border-ok/30",
  bad: "bg-bad/10 text-bad border-bad/30",
  info: "bg-info/10 text-info border-info/30",
  teal: "bg-teal-soft text-teal border-teal/30",
};

// Maps common backend enum values to a sensible tone automatically,
// but `tone` can always be passed explicitly to override.
const AUTO_TONE = {
  easy: "ok",
  medium: "signal",
  hard: "bad",
  solved: "ok",
  attempted: "signal",
  "not started": "neutral",
};

export default function Badge({ children, tone, className = "" }) {
  const resolvedTone = tone || AUTO_TONE[String(children).toLowerCase()] || "neutral";
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium capitalize ${TONE_CLASSES[resolvedTone]} ${className}`}
    >
      {children}
    </span>
  );
}
