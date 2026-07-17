// The signature visual motif of the app: a cockpit-style radial gauge.
// Reused for ATS score, interview average score, and overall dashboard
// readiness so the whole app reads as one instrument panel.
export default function ReadinessDial({
  value = 0,
  max = 100,
  size = 120,
  strokeWidth = 10,
  label,
  sublabel,
  tone = "signal", // signal | ok | bad | info
}) {
  const clamped = Math.max(0, Math.min(value, max));
  const pct = max > 0 ? clamped / max : 0;

  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  // Gauge sweeps 270deg (like a speedometer), leaving a 90deg gap at the bottom
  const sweep = 0.75;
  const dashArray = circumference * sweep;
  const dashOffset = dashArray * (1 - pct);

  const toneColor = {
    signal: "#F5A623",
    ok: "#34D399",
    bad: "#F87171",
    info: "#60A5FA",
  }[tone];

  const rotation = 135; // start angle so the gap sits at the bottom

  return (
    <div
      className="relative inline-flex items-center justify-center"
      style={{ width: size, height: size }}
      role="img"
      aria-label={`${label || "Score"}: ${clamped} out of ${max}`}
    >
      <svg width={size} height={size} className="-rotate-0">
        <g style={{ transform: `rotate(${rotation}deg)`, transformOrigin: "50% 50%" }}>
          {/* Track */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="#1B1E27"
            strokeWidth={strokeWidth}
            strokeDasharray={`${dashArray} ${circumference}`}
            strokeLinecap="round"
          />
          {/* Value */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke={toneColor}
            strokeWidth={strokeWidth}
            strokeDasharray={`${dashArray} ${circumference}`}
            strokeDashoffset={dashOffset}
            strokeLinecap="round"
            style={{ transition: "stroke-dashoffset 0.8s cubic-bezier(.4,0,.2,1)" }}
          />
        </g>
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="font-mono text-2xl font-semibold tabular-nums">{Math.round(clamped)}</span>
        {sublabel && <span className="text-[10px] text-ink2 mt-0.5 uppercase tracking-wide">{sublabel}</span>}
      </div>
    </div>
  );
}
