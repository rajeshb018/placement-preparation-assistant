import { useCallback, useState } from "react";
import { MessageSquareText, History, ArrowLeft } from "lucide-react";
import AppShell from "../components/layout/AppShell";
import Card from "../components/ui/Card";
import Loader from "../components/ui/Loader";
import Alert from "../components/ui/Alert";
import EmptyState from "../components/ui/EmptyState";
import Badge from "../components/ui/Badge";
import Button from "../components/ui/Button";
import { Select, Textarea } from "../components/ui/Input";
import QuestionCard from "../components/interview/QuestionCard";
import FeedbackPanel from "../components/interview/FeedbackPanel";
import { useApi } from "../hooks/useApi";
import * as interviewService from "../services/interviewService";

const TYPES = ["", "HR", "Technical", "Company-Specific"];
const DIFFICULTIES = ["", "Easy", "Medium", "Hard"];

export default function Interview() {
  const [filters, setFilters] = useState({ type: "", difficulty: "" });
  const [selected, setSelected] = useState(null);
  const [answer, setAnswer] = useState("");
  const [feedback, setFeedback] = useState(null);
  const [submitError, setSubmitError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showAttempts, setShowAttempts] = useState(false);

  const questionsFetcher = useCallback(
    () => interviewService.getInterviewQuestions(filters),
    [filters.type, filters.difficulty]
  );
  const { data: questions, error, isLoading } = useApi(questionsFetcher, [
    filters.type,
    filters.difficulty,
  ]);

  const attemptsFetcher = useCallback(() => interviewService.getInterviewAttempts(), []);
  const [attempts, setAttempts] = useState(null);
  const [attemptsLoading, setAttemptsLoading] = useState(false);
  const [attemptsError, setAttemptsError] = useState("");

  const loadAttempts = async () => {
    setShowAttempts(true);
    setAttemptsLoading(true);
    setAttemptsError("");
    try {
      const data = await attemptsFetcher();
      setAttempts(data);
    } catch (err) {
      setAttemptsError(err?.response?.data?.message || "Couldn't load attempts.");
    } finally {
      setAttemptsLoading(false);
    }
  };

  const handleSelect = (q) => {
    setSelected(q);
    setAnswer("");
    setFeedback(null);
    setSubmitError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!answer.trim()) return;
    setIsSubmitting(true);
    setSubmitError("");
    try {
      const data = await interviewService.submitInterviewAnswer(selected._id, answer);
      setFeedback(data.feedback);
    } catch (err) {
      setSubmitError(err?.response?.data?.message || "Couldn't submit your answer. Try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (showAttempts) {
    return (
      <AppShell title="Interview Practice">
        <button
          onClick={() => setShowAttempts(false)}
          className="btn-ghost !px-2 mb-5 text-sm"
        >
          <ArrowLeft className="w-4 h-4" /> Back to questions
        </button>
        <Card>
          <h3 className="font-display font-semibold mb-4">Your past attempts</h3>
          {attemptsLoading && <Loader label="Loading attempts…" />}
          {attemptsError && <Alert type="error">{attemptsError}</Alert>}
          {attempts?.length === 0 && (
            <p className="text-sm text-ink2">No attempts yet — answer a question to get started.</p>
          )}
          {attempts?.length > 0 && (
            <ul className="space-y-3">
              {attempts.map((a) => (
                <li key={a._id} className="border-b border-line last:border-0 pb-3 last:pb-0">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm text-white font-medium">
                      {a.questionId?.question}
                    </span>
                    <span className="font-mono text-signal text-sm">{a.aiFeedback?.score}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    {a.questionId?.type && <Badge tone="neutral">{a.questionId.type}</Badge>}
                    <span className="text-xs text-ink2">
                      {new Date(a.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </Card>
      </AppShell>
    );
  }

  if (selected) {
    return (
      <AppShell title="Interview Practice">
        <button onClick={() => setSelected(null)} className="btn-ghost !px-2 mb-5 text-sm">
          <ArrowLeft className="w-4 h-4" /> Back to questions
        </button>

        <div className="grid lg:grid-cols-2 gap-6">
          <Card>
            <div className="flex items-center gap-2 mb-4">
              <Badge tone="neutral">{selected.type}</Badge>
              <Badge>{selected.difficulty}</Badge>
              {selected.company && <Badge tone="teal">{selected.company}</Badge>}
            </div>
            <p className="text-white font-medium mb-5">{selected.question}</p>

            <form onSubmit={handleSubmit} className="space-y-4">
              {submitError && <Alert type="error">{submitError}</Alert>}
              <Textarea
                value={answer}
                onChange={(e) => setAnswer(e.target.value)}
                placeholder="Type your answer here…"
                className="min-h-[180px]"
                required
              />
              <Button type="submit" isLoading={isSubmitting} disabled={!answer.trim()}>
                Submit answer
              </Button>
            </form>
          </Card>

          <div>
            {feedback ? (
              <FeedbackPanel feedback={feedback} />
            ) : (
              <Card className="h-full flex items-center">
                <EmptyState
                  icon={MessageSquareText}
                  title="Feedback will appear here"
                  description="Submit your answer to get an AI-generated score, strengths, and things to improve."
                />
              </Card>
            )}
          </div>
        </div>
      </AppShell>
    );
  }

  return (
    <AppShell title="Interview Practice">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <div className="flex flex-wrap gap-3">
          <Select
            value={filters.type}
            onChange={(e) => setFilters({ ...filters, type: e.target.value })}
            className="w-auto"
          >
            {TYPES.map((t) => (
              <option key={t} value={t}>
                {t || "All types"}
              </option>
            ))}
          </Select>
          <Select
            value={filters.difficulty}
            onChange={(e) => setFilters({ ...filters, difficulty: e.target.value })}
            className="w-auto"
          >
            {DIFFICULTIES.map((d) => (
              <option key={d} value={d}>
                {d || "All difficulties"}
              </option>
            ))}
          </Select>
        </div>
        <Button variant="secondary" onClick={loadAttempts}>
          <History className="w-4 h-4" /> Past attempts
        </Button>
      </div>

      {isLoading && <Loader fullscreen label="Loading questions…" />}
      {error && <Alert type="error">{error}</Alert>}

      {questions?.length === 0 && (
        <EmptyState
          icon={MessageSquareText}
          title="No questions match those filters"
          description="Try widening your filters to see more questions."
        />
      )}

      {questions?.length > 0 && (
        <div className="space-y-3">
          {questions.map((q) => (
            <QuestionCard key={q._id} question={q} onClick={() => handleSelect(q)} />
          ))}
        </div>
      )}
    </AppShell>
  );
}
