import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import * as authService from "../services/authService";
import Input, { Field } from "../components/ui/Input";
import Button from "../components/ui/Button";
import Alert from "../components/ui/Alert";
import PublicNavbar from "../components/layout/PublicNavbar";

export default function ResetPassword() {
  const { token } = useParams();
  const navigate = useNavigate();
  const [newPassword, setNewPassword] = useState("");
  const [error, setError] = useState("");
  const [isDone, setIsDone] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);
    try {
      await authService.resetPassword(token, newPassword);
      setIsDone(true);
      setTimeout(() => navigate("/login"), 2000);
    } catch (err) {
      setError(err?.response?.data?.message || "That reset link is invalid or has expired.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <PublicNavbar />
      <div className="flex-1 flex items-center justify-center px-5 py-16">
        <div className="w-full max-w-sm">
          <div className="text-center mb-8">
            <h1 className="font-display text-2xl font-semibold">Set a new password</h1>
            <p className="text-ink2 text-sm mt-1.5">Make it something you'll remember this time</p>
          </div>

          <div className="panel p-6 space-y-4">
            {isDone ? (
              <Alert type="success">Password updated. Redirecting you to sign in…</Alert>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                {error && <Alert type="error">{error}</Alert>}
                <Field label="New password" htmlFor="newPassword" hint="At least 6 characters">
                  <Input
                    id="newPassword"
                    type="password"
                    required
                    minLength={6}
                    autoComplete="new-password"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    placeholder="••••••••"
                  />
                </Field>
                <Button type="submit" isLoading={isLoading} className="w-full">
                  Update password
                </Button>
              </form>
            )}
          </div>

          <p className="text-center text-sm text-ink2 mt-6">
            <Link to="/login" className="text-signal hover:underline">
              Back to sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
