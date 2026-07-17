import { useCallback, useState } from "react";
import { FileText, Sparkles, History } from "lucide-react";
import AppShell from "../components/layout/AppShell";
import Card from "../components/ui/Card";
import Alert from "../components/ui/Alert";
import Loader from "../components/ui/Loader";
import EmptyState from "../components/ui/EmptyState";
import ReadinessDial from "../components/ui/ReadinessDial";
import ResumeUploadCard from "../components/resume/ResumeUploadCard";
import ScoreBreakdown from "../components/resume/ScoreBreakdown";
import { useApi } from "../hooks/useApi";
import * as resumeService from "../services/resumeService";

export default function Resume() {
  const [result, setResult] = useState(null);
  const [uploadError, setUploadError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [progress, setProgress] = useState(0);

  const historyFetcher = useCallback(() => resumeService.getResumeHistory(), []);
  const { data: history, isLoading: historyLoading, refetch } = useApi(historyFetcher, []);

  const handleUpload = async ({ file, targetRole }) => {
    setIsSubmitting(true);
    setUploadError("");
    setProgress(0);
    try {
      const data = await resumeService.uploadResume(file, targetRole, setProgress);
      setResult(data);
      refetch();
    } catch (err) {
      setUploadError(err?.response?.data?.message || "Upload failed. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AppShell title="Resume Analyzer">
      <div className="grid lg:grid-cols-2 gap-6">
        <div className="space-y-6">
          <Card>
            <div className="flex items-center gap-2 mb-5">
              <FileText className="w-4 h-4 text-signal" />
              <h3 className="font-display font-semibold">Upload resume</h3>
            </div>
            {uploadError && <Alert type="error" className="mb-4">{uploadError}</Alert>}
            <ResumeUploadCard onSubmit={handleUpload} isSubmitting={isSubmitting} progress={progress} />
          </Card>

          {/* History */}
          <Card>
            <div className="flex items-center gap-2 mb-5">
              <History className="w-4 h-4 text-ink2" />
              <h3 className="font-display font-semibold">Past uploads</h3>
            </div>
            {historyLoading && <Loader label="Loading history…" />}
            {history?.length === 0 && (
              <p className="text-sm text-ink2">No previous uploads yet.</p>
            )}
            {history?.length > 0 && (
              <ul className="space-y-2.5">
                {history.map((r) => (
                  <li
                    key={r._id}
                    className="flex items-center justify-between text-sm border-b border-line last:border-0 pb-2.5 last:pb-0"
                  >
                    <div>
                      <span className="text-white font-medium">v{r.version}</span>
                      <span className="text-ink2 ml-2">{r.targetRole}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-signal">{r.atsScore}</span>
                      <span className="text-ink2 text-xs">
                        {new Date(r.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </Card>
        </div>

        <div>
          {result ? (
            <Card className="sticky top-24">
              <div className="flex items-center gap-2 mb-5">
                <Sparkles className="w-4 h-4 text-signal" />
                <h3 className="font-display font-semibold">Analysis result</h3>
              </div>

              <div className="flex items-center justify-center mb-6">
                <ReadinessDial value={result.score} size={140} sublabel="ATS score" tone="signal" />
              </div>

              <ScoreBreakdown breakdown={result.breakdown} />

              {result.suggestions?.length > 0 && (
                <div className="mt-6">
                  <p className="text-xs font-mono uppercase tracking-wide text-ink2 mb-2.5">
                    AI suggestions
                  </p>
                  <ul className="space-y-2">
                    {result.suggestions.map((s, i) => (
                      <li
                        key={i}
                        className="text-sm text-white/90 bg-surface-raised rounded-lg px-3 py-2.5 border border-line"
                      >
                        {s}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </Card>
          ) : (
            <Card className="h-full flex items-center">
              <EmptyState
                icon={FileText}
                title="No analysis yet"
                description="Upload a PDF resume to see your ATS score, section breakdown, and AI-generated suggestions here."
              />
            </Card>
          )}
        </div>
      </div>
    </AppShell>
  );
}
