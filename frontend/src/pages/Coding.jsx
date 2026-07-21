import { useCallback, useState } from "react";
import { Code2, ListChecks, ArrowLeft, CheckCircle2 } from "lucide-react";
import AppShell from "../components/layout/AppShell";
import Card from "../components/ui/Card";
import Loader from "../components/ui/Loader";
import Alert from "../components/ui/Alert";
import EmptyState from "../components/ui/EmptyState";
import Badge from "../components/ui/Badge";
import Button from "../components/ui/Button";
import Input,{ Select} from "../components/ui/Input";
import QuestionListItem from "../components/coding/QuestionListItem";
import CodeEditorPanel from "../components/coding/CodeEditorPanel";
import { useApi } from "../hooks/useApi";
import * as codingService from "../services/codingService";

const DIFFICULTIES = ["", "Easy", "Medium", "Hard"];

export default function Coding() {
  const [difficulty, setDifficulty] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [selected, setSelected] = useState(null);
  const [code, setCode] = useState("");
  const [language, setLanguage] = useState("JavaScript");
  const [submitResult, setSubmitResult] = useState(null);
  const [submitError, setSubmitError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showProgress, setShowProgress] = useState(false);

  const [currentPage, setCurrentPage] = useState(1);
  const questionsPerPage = 10;

  const questionsFetcher = useCallback(
    () => codingService.getCodingQuestions(difficulty ? { difficulty } : {}),
    [difficulty]
  );
  const { data: questions, error, isLoading } = useApi(questionsFetcher, [difficulty]);
  const indexOfLastQuestion = currentPage * questionsPerPage;
  const indexOfFirstQuestion = indexOfLastQuestion - questionsPerPage;
  const filteredQuestions =
    questions?.filter((q) =>
      q.title.toLowerCase().includes(searchTerm.toLowerCase())
  ) || [];
 const currentQuestions = filteredQuestions.slice(
  indexOfFirstQuestion,
  indexOfLastQuestion
);

  const [progress, setProgress] = useState(null);
  const [progressLoading, setProgressLoading] = useState(false);
  const [progressError, setProgressError] = useState("");

  const loadProgress = async () => {
    setShowProgress(true);
    setProgressLoading(true);
    setProgressError("");
    try {
      const data = await codingService.getMyCodingProgress();
      setProgress(data);
    } catch (err) {
      setProgressError(err?.response?.data?.message || "Couldn't load your progress.");
    } finally {
      setProgressLoading(false);
    }
  };

  const [detailLoading, setDetailLoading] = useState(false);
  const [detailError, setDetailError] = useState("");

  const handleSelect = async (q) => {
    setDetailLoading(true);
    setDetailError("");
    setCode("");
    setSubmitResult(null);
    setSubmitError("");
    try {
      const full = await codingService.getCodingQuestionById(q._id);
      setSelected(full);
    } catch (err) {
      setDetailError(err?.response?.data?.message || "Couldn't load that question.");
      setSelected(q); // fall back to the list version rather than blocking the user
    } finally {
      setDetailLoading(false);
    }
  };

  const handleSubmit = async (status) => {
    if (!code.trim()) return;
    setIsSubmitting(true);
    setSubmitError("");
    try {
      const data = await codingService.submitCode({
        questionId: selected._id,
        code,
        language,
        status,
      });
      setSubmitResult(data);
    } catch (err) {
      setSubmitError(err?.response?.data?.message || "Couldn't submit your solution.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (showProgress) {
    return (
      <AppShell title="Coding Practice">
        <button onClick={() => setShowProgress(false)} className="btn-ghost !px-2 mb-5 text-sm">
          <ArrowLeft className="w-4 h-4" /> Back to questions
        </button>
        <Card>
          <h3 className="font-display font-semibold mb-4">Your progress</h3>
          {progressLoading && <Loader label="Loading progress…" />}
          {progressError && <Alert type="error">{progressError}</Alert>}
          {progress?.length === 0 && (
            <p className="text-sm text-ink2">No submissions yet — solve a question to get started.</p>
          )}
          {progress?.length > 0 && (
            <ul className="space-y-3">
              {progress.map((p) => (
                <li key={p._id} className="flex items-center justify-between border-b border-line last:border-0 pb-3 last:pb-0">
                  <div>
                    <p className="text-sm text-white font-medium">{p.questionId?.title}</p>
                    <p className="text-xs text-ink2 mt-0.5">
                      {p.attempts} attempt{p.attempts === 1 ? "" : "s"} · {p.language}
                    </p>
                  </div>
                  <Badge>{p.status}</Badge>
                </li>
              ))}
            </ul>
          )}
        </Card>
      </AppShell>
    );
  }

  if (detailLoading) {
    return (
      <AppShell title="Coding Practice">
        <Loader fullscreen label="Loading question…" />
      </AppShell>
    );
  }

  if (selected) {
    return (
      <AppShell title="Coding Practice">
        <button onClick={() => setSelected(null)} className="btn-ghost !px-2 mb-5 text-sm">
          <ArrowLeft className="w-4 h-4" /> Back to questions
        </button>

        <div className="grid lg:grid-cols-2 gap-6">
          <Card>
            <div className="flex items-center gap-2 mb-3">
              <Badge>{selected.difficulty}</Badge>
              {selected.topic && <Badge tone="neutral">{selected.topic}</Badge>}
            </div>
            <h3 className="font-display font-semibold text-lg mb-3">{selected.title}</h3>
            <p className="text-sm text-white/80 leading-relaxed whitespace-pre-line mb-4">
              {selected.description}
            </p>
            {selected.constraints && (
              <div className="mb-4">
                <p className="text-xs font-mono uppercase tracking-wide text-ink2 mb-1.5">
                  Constraints
                </p>
                <p className="text-sm text-white/70 font-mono whitespace-pre-line">
                  {selected.constraints}
                </p>
              </div>
            )}
            {selected.testCases?.length > 0 && (
              <div>
                <p className="text-xs font-mono uppercase tracking-wide text-ink2 mb-2">
                  Sample test cases
                </p>
                <div className="space-y-2">
                  {selected.testCases.map((tc, i) => (
                    <div key={i} className="bg-surface-raised border border-line rounded-lg p-3 text-xs font-mono space-y-1">
                      <p className="text-ink2">
                        Input: <span className="text-white">{tc.input}</span>
                      </p>
                      {tc.expectedOutput && (
                        <p className="text-ink2">
                          Output: <span className="text-white">{tc.expectedOutput}</span>
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </Card>

          <div className="space-y-4">
            <CodeEditorPanel code={code} setCode={setCode} language={language} setLanguage={setLanguage} />

            {submitError && <Alert type="error">{submitError}</Alert>}

            {submitResult ? (
              <Alert type="success">
                Submission recorded — status: {submitResult.status}. Attempt #{submitResult.attempts}.
              </Alert>
            ) : (
              <p className="text-xs text-ink2 leading-relaxed">
                Submissions are recorded but not auto-graded yet (no sandboxed judge is wired up on
                the backend). Mark it yourself once you've verified it against the sample cases.
              </p>
            )}

            <div className="flex gap-3">
              <Button
                variant="secondary"
                isLoading={isSubmitting}
                disabled={!code.trim()}
                onClick={() => handleSubmit("Attempted")}
              >
                Save attempt
              </Button>
              <Button isLoading={isSubmitting} disabled={!code.trim()} onClick={() => handleSubmit("Solved")}>
                <CheckCircle2 className="w-4 h-4" /> Mark solved
              </Button>
            </div>
          </div>
        </div>
      </AppShell>
    );
  }

  return (
    <AppShell title="Coding Practice">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
      <input
              placeholder="Search questions..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="input"
        />
        <Select value={difficulty} onChange={(e) => setDifficulty(e.target.value)} className="w-auto">
          {DIFFICULTIES.map((d) => (
            <option key={d} value={d}>
              {d || "All difficulties"}
            </option>
          ))}
        </Select>
        <Button variant="secondary" onClick={loadProgress}>
          <ListChecks className="w-4 h-4" /> My progress
        </Button>
      </div>

      {isLoading && <Loader fullscreen label="Loading questions…" />}
      {error && <Alert type="error">{error}</Alert>}
      {detailError && <Alert type="error" className="mb-4">{detailError}</Alert>}

      {questions?.length === 0 && (
        <EmptyState
          icon={Code2}
          title="No questions match that filter"
          description="Try a different difficulty to see more questions."
        />
      )}

      {questions?.length > 0 && (
        <>
        <div className="space-y-3">
         {currentQuestions.map((q) => (
            <QuestionListItem
               key={q._id} question={q}onClick={() => handleSelect(q)}/>
            ))} 
        </div>
        <div className="flex justify-center items-center gap-4 mt-6">
  <Button
    variant="secondary"
    disabled={currentPage === 1}
    onClick={() => setCurrentPage(currentPage - 1)}
  >
    Previous
  </Button>

  <span className="text-sm text-white">
    Page {currentPage}
  </span>

  <Button
    variant="secondary"
    disabled={indexOfLastQuestion >= questions.length}
    onClick={() => setCurrentPage(currentPage + 1)}
  >
    Next
  </Button>
</div>
</>
      )}
    </AppShell>
  );
}
