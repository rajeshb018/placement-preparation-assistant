import { CheckCircle2, TrendingUp } from "lucide-react";
import ReadinessDial from "../ui/ReadinessDial";

export default function FeedbackPanel({ feedback }) {
  if (!feedback) return null;

  const tone = feedback.score >= 70 ? "ok" : feedback.score >= 40 ? "signal" : "bad";

  return (
    <div className="panel p-5 space-y-5">
      <div className="flex items-center gap-4">
        <ReadinessDial value={feedback.score || 0} size={88} strokeWidth={8} sublabel="Score" tone={tone} />
        <div>
          <h3 className="font-display font-semibold text-white">AI feedback</h3>
          <p className="text-sm text-ink2">Based on the answer you just submitted</p>
        </div>
      </div>

      {feedback.strengths?.length > 0 && (
        <div>
          <p className="text-xs font-mono uppercase tracking-wide text-ok mb-2">Strengths</p>
          <ul className="space-y-1.5">
            {feedback.strengths.map((s, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-white/90">
                <CheckCircle2 className="w-4 h-4 text-ok mt-0.5 shrink-0" />
                {s}
              </li>
            ))}
          </ul>
        </div>
      )}

      {feedback.improvements?.length > 0 && (
        <div>
          <p className="text-xs font-mono uppercase tracking-wide text-signal mb-2">Improve</p>
          <ul className="space-y-1.5">
            {feedback.improvements.map((s, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-white/90">
                <TrendingUp className="w-4 h-4 text-signal mt-0.5 shrink-0" />
                {s}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
