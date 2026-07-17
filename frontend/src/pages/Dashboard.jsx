import { useCallback } from "react";
import { Link } from "react-router-dom";
import { Flame, FileText, MessageSquareText, Code2, ArrowRight } from "lucide-react";
import AppShell from "../components/layout/AppShell";
import Card from "../components/ui/Card";
import Loader from "../components/ui/Loader";
import Alert from "../components/ui/Alert";
import ReadinessDial from "../components/ui/ReadinessDial";
import { useApi } from "../hooks/useApi";
import { useAuth } from "../hooks/useAuth";
import * as dashboardService from "../services/dashboardService";

export default function Dashboard() {
  const { user } = useAuth();
  const fetcher = useCallback(() => dashboardService.getDashboard(), []);
  const { data, error, isLoading } = useApi(fetcher, []);

  const firstName = user?.name?.split(" ")[0];

  return (
    <AppShell title="Dashboard">
      <div className="mb-8">
        <h2 className="font-display text-2xl font-semibold">
          {firstName ? `Welcome back, ${firstName}` : "Welcome back"}
        </h2>
        <p className="text-ink2 text-sm mt-1">Here's where your prep stands today.</p>
      </div>

      {isLoading && <Loader fullscreen label="Pulling your stats…" />}
      {error && <Alert type="error">{error}</Alert>}

      {data && (
        <div className="space-y-6">
          {/* Streak strip */}
          <Card className="flex items-center justify-between !py-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-signal-soft border border-signal/30 flex items-center justify-center">
                <Flame className="w-5 h-5 text-signal" />
              </div>
              <div>
                <p className="text-sm text-white font-medium">
                  {data.streak > 0 ? `${data.streak}-day streak` : "No active streak yet"}
                </p>
                <p className="text-xs text-ink2">
                  {data.lastActiveDate
                    ? `Last active ${new Date(data.lastActiveDate).toLocaleDateString()}`
                    : "Do something today to start one"}
                </p>
              </div>
            </div>
          </Card>

          {/* Score dials */}
          <div className="grid sm:grid-cols-3 gap-5">
            <Card className="flex flex-col items-center text-center">
              <ReadinessDial
                value={data.resumeScore ?? 0}
                sublabel="ATS score"
                tone="signal"
              />
              <p className="text-sm text-white font-medium mt-4">Resume</p>
              <p className="text-xs text-ink2 mt-1">
                {data.resumeScore != null
                  ? `Version ${data.resumeVersion}`
                  : "Not analyzed yet"}
              </p>
              <Link to="/resume" className="btn-ghost text-xs mt-3 !px-2 !py-1">
                {data.resumeScore != null ? "Re-analyze" : "Analyze now"} <ArrowRight className="w-3 h-3" />
              </Link>
            </Card>

            <Card className="flex flex-col items-center text-center">
              <ReadinessDial value={data.interview?.average ?? 0} sublabel="Avg score" tone="info" />
              <p className="text-sm text-white font-medium mt-4">Interview</p>
              <p className="text-xs text-ink2 mt-1">{data.interview?.attempted ?? 0} attempted</p>
              <Link to="/interview" className="btn-ghost text-xs mt-3 !px-2 !py-1">
                Practice <ArrowRight className="w-3 h-3" />
              </Link>
            </Card>

            <Card className="flex flex-col items-center text-center">
              <ReadinessDial
                value={data.coding?.totalSolved ?? 0}
                max={Math.max(data.coding?.totalSolved ?? 0, 50)}
                sublabel="Solved"
                tone="ok"
              />
              <p className="text-sm text-white font-medium mt-4">Coding</p>
              <p className="text-xs text-ink2 mt-1">
                {data.coding?.easy ?? 0} easy · {data.coding?.medium ?? 0} med · {data.coding?.hard ?? 0} hard
              </p>
              <Link to="/coding" className="btn-ghost text-xs mt-3 !px-2 !py-1">
                Practice <ArrowRight className="w-3 h-3" />
              </Link>
            </Card>
          </div>

          {/* Quick actions */}
          <div className="grid sm:grid-cols-3 gap-5">
            <QuickAction to="/resume" icon={FileText} label="Upload a resume" />
            <QuickAction to="/interview" icon={MessageSquareText} label="Answer a question" />
            <QuickAction to="/coding" icon={Code2} label="Solve a problem" />
          </div>
        </div>
      )}
    </AppShell>
  );
}

function QuickAction({ to, icon: Icon, label }) {
  return (
    <Link
      to={to}
      className="panel p-4 flex items-center gap-3 hover:border-signal/40 transition-colors"
    >
      <div className="w-9 h-9 rounded-lg bg-surface-raised border border-line flex items-center justify-center">
        <Icon className="w-4 h-4 text-ink2" />
      </div>
      <span className="text-sm text-white font-medium">{label}</span>
      <ArrowRight className="w-4 h-4 text-ink2 ml-auto" />
    </Link>
  );
}
