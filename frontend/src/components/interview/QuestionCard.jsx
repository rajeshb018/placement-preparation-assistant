import { ChevronRight } from "lucide-react";
import Badge from "../ui/Badge";

export default function QuestionCard({ question, onClick }) {
  return (
    <button
      onClick={onClick}
      className="w-full text-left panel p-4 hover:border-signal/40 transition-colors flex items-center justify-between gap-4 group"
    >
      <div className="min-w-0">
        <div className="flex items-center gap-2 mb-2">
          <Badge tone="neutral">{question.type}</Badge>
          <Badge>{question.difficulty}</Badge>
          {question.company && <Badge tone="teal">{question.company}</Badge>}
        </div>
        <p className="text-sm text-white font-medium truncate">{question.question}</p>
      </div>
      <ChevronRight className="w-4 h-4 text-ink2 group-hover:text-signal shrink-0 transition-colors" />
    </button>
  );
}
