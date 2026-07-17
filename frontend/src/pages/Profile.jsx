import { useCallback } from "react";
import { ShieldCheck } from "lucide-react";
import AppShell from "../components/layout/AppShell";
import Card from "../components/ui/Card";
import Loader from "../components/ui/Loader";
import Alert from "../components/ui/Alert";
import Badge from "../components/ui/Badge";
import { useAuth } from "../hooks/useAuth";
import { useApi } from "../hooks/useApi";
import * as dashboardService from "../services/dashboardService";

export default function Profile() {
  const { user } = useAuth();
  const fetcher = useCallback(() => dashboardService.getDashboard(), []);
  const { data, error, isLoading } = useApi(fetcher, []);

  const initials = (user?.name || "?")
    .split(" ")
    .map((p) => p[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  return (
    <AppShell title="Profile">
      <div className="max-w-2xl space-y-6">
        <Card className="flex items-center gap-5">
          <div className="w-16 h-16 rounded-full bg-signal-soft border border-signal/30 flex items-center justify-center text-xl font-semibold text-signal shrink-0">
            {initials}
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <h2 className="font-display text-lg font-semibold truncate">{user?.name}</h2>
              {user?.role === "admin" && (
                <Badge tone="info">
                  <ShieldCheck className="w-3 h-3 mr-1 inline" /> Admin
                </Badge>
              )}
            </div>
            <p className="text-sm text-ink2 truncate">{user?.email}</p>
          </div>
        </Card>

        <Card>
          <h3 className="font-display font-semibold mb-4">Prep stats</h3>
          {isLoading && <Loader label="Loading stats…" />}
          {error && <Alert type="error">{error}</Alert>}
          {data && (
            <div className="grid grid-cols-3 gap-4 text-center">
              <div>
                <p className="font-mono text-xl font-semibold text-signal">
                  {data.resumeScore ?? "—"}
                </p>
                <p className="text-xs text-ink2 mt-1">Resume score</p>
              </div>
              <div>
                <p className="font-mono text-xl font-semibold text-info">
                  {data.interview?.average ?? 0}
                </p>
                <p className="text-xs text-ink2 mt-1">Interview avg</p>
              </div>
              <div>
                <p className="font-mono text-xl font-semibold text-ok">
                  {data.coding?.totalSolved ?? 0}
                </p>
                <p className="text-xs text-ink2 mt-1">Problems solved</p>
              </div>
            </div>
          )}
        </Card>

        <Card>
          <h3 className="font-display font-semibold mb-2">Editing your details</h3>
          <p className="text-sm text-ink2 leading-relaxed">
            Profile editing (college, branch, graduation year) isn't available yet — the backend
            doesn't currently expose an endpoint to update these fields. This section will light up
            once a <code className="font-mono text-xs bg-surface-raised px-1.5 py-0.5 rounded">PUT /api/profile</code>{" "}
            route is added.
          </p>
        </Card>
      </div>
    </AppShell>
  );
}
