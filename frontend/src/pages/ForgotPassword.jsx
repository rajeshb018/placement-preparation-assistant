import { useState } from "react";
import { Link } from "react-router-dom";
import * as authService from "../services/authService";
import Input, { Field } from "../components/ui/Input";
import Button from "../components/ui/Button";
import Alert from "../components/ui/Alert";
import PublicNavbar from "../components/layout/PublicNavbar";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState(null); // { type, message }
  const [devResetUrl, setDevResetUrl] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setStatus(null);
    setDevResetUrl(null);
    try {
      const data = await authService.forgotPassword(email);
      setStatus({ type: "success", message: data.message });
      if (data.devResetUrl) setDevResetUrl(data.devResetUrl);
    } catch (err) {
      setStatus({
        type: "error",
        message: err?.response?.data?.message || "Something went wrong. Please try again.",
      });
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
            <h1 className="font-display text-2xl font-semibold">Reset your password</h1>
            <p className="text-ink2 text-sm mt-1.5">We'll email you a reset link</p>
          </div>

          <form onSubmit={handleSubmit} className="panel p-6 space-y-4">
            {status && <Alert type={status.type}>{status.message}</Alert>}

            {devResetUrl && (
              <Alert type="info">
                Dev mode — SMTP isn't wired up yet, so here's the link directly:{" "}
                <Link to={devResetUrl.replace(/^.*\/reset-password/, "/reset-password")} className="underline">
                  Open reset link
                </Link>
              </Alert>
            )}

            <Field label="Email" htmlFor="email">
              <Input
                id="email"
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@college.edu"
              />
            </Field>

            <Button type="submit" isLoading={isLoading} className="w-full">
              Send reset link
            </Button>
          </form>

          <p className="text-center text-sm text-ink2 mt-6">
            Remembered it?{" "}
            <Link to="/login" className="text-signal hover:underline">
              Back to sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
