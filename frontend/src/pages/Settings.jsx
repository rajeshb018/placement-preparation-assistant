import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { KeyRound, LogOut } from "lucide-react";
import AppShell from "../components/layout/AppShell";
import Card from "../components/ui/Card";
import Button from "../components/ui/Button";
import Alert from "../components/ui/Alert";
import { useAuth } from "../hooks/useAuth";
import * as authService from "../services/authService";

export default function Settings() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [status, setStatus] = useState(null);
  const [isSending, setIsSending] = useState(false);

  const handleSendReset = async () => {
    setIsSending(true);
    setStatus(null);
    try {
      const data = await authService.forgotPassword(user.email);
      setStatus({ type: "success", message: data.message });
    } catch (err) {
      setStatus({
        type: "error",
        message: err?.response?.data?.message || "Couldn't send the reset email.",
      });
    } finally {
      setIsSending(false);
    }
  };

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <AppShell title="Settings">
      <div className="max-w-2xl space-y-6">
        <Card>
          <div className="flex items-center gap-2 mb-1.5">
            <KeyRound className="w-4 h-4 text-signal" />
            <h3 className="font-display font-semibold">Security</h3>
          </div>
          <p className="text-sm text-ink2 mb-4">
            Send a password reset link to <span className="text-white">{user?.email}</span>.
          </p>
          {status && (
            <Alert type={status.type} className="mb-4">
              {status.message}
            </Alert>
          )}
          <Button variant="secondary" isLoading={isSending} onClick={handleSendReset}>
            Send reset link
          </Button>
        </Card>

        <Card>
          <div className="flex items-center gap-2 mb-1.5">
            <LogOut className="w-4 h-4 text-bad" />
            <h3 className="font-display font-semibold">Session</h3>
          </div>
          <p className="text-sm text-ink2 mb-4">Sign out of PrepPilot on this device.</p>
          <Button variant="danger" onClick={handleLogout}>
            Sign out
          </Button>
        </Card>
      </div>
    </AppShell>
  );
}
