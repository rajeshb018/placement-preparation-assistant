const ROWS = [
  { key: "keywordMatch", label: "Keyword match" },
  { key: "sectionCompleteness", label: "Section completeness" },
  { key: "formatting", label: "Formatting" },
];

export default function ScoreBreakdown({ breakdown }) {
  if (!breakdown) return null;

  return (
    <div className="space-y-4">
      {ROWS.map(({ key, label }) => {
        const value = breakdown[key] ?? 0;
        return (
          <div key={key}>
            <div className="flex items-center justify-between text-sm mb-1.5">
              <span className="text-ink2">{label}</span>
              <span className="font-mono text-white">{value}</span>
            </div>
            <div className="h-1.5 rounded-full bg-surface-raised overflow-hidden">
              <div
                className="h-full rounded-full bg-signal transition-all duration-700"
                style={{ width: `${Math.max(0, Math.min(value, 100))}%` }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}
