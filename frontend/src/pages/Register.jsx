import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import Input, { Field } from "../components/ui/Input";
import Button from "../components/ui/Button";
import Alert from "../components/ui/Alert";
import PublicNavbar from "../components/layout/PublicNavbar";

const CURRENT_YEAR = new Date().getFullYear();

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    college: "",
    branch: "",
    graduationYear: "",
  });
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);
    try {
      const payload = {
        ...form,
        graduationYear: form.graduationYear ? Number(form.graduationYear) : undefined,
      };
      await register(payload);
      navigate("/dashboard", { replace: true });
    } catch (err) {
      setError(err?.response?.data?.message || "Something went wrong. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <PublicNavbar />
      <div className="flex-1 flex items-center justify-center px-5 py-16">
        <div className="w-full max-w-md">
          <div className="text-center mb-8">
            <h1 className="font-display text-2xl font-semibold">Create your account</h1>
            <p className="text-ink2 text-sm mt-1.5">Get your first readiness score in minutes</p>
          </div>

          <form onSubmit={handleSubmit} className="panel p-6 space-y-4">
            {error && <Alert type="error">{error}</Alert>}

            <Field label="Full name" htmlFor="name">
              <Input
                id="name"
                name="name"
                required
                autoComplete="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Priya Sharma"
              />
            </Field>

            <Field label="Email" htmlFor="email">
              <Input
                id="email"
                name="email"
                type="email"
                required
                autoComplete="email"
                value={form.email}
                onChange={handleChange}
                placeholder="you@college.edu"
              />
            </Field>

            <Field label="Password" htmlFor="password" hint="At least 6 characters">
              <Input
                id="password"
                name="password"
                type="password"
                required
                minLength={6}
                autoComplete="new-password"
                value={form.password}
                onChange={handleChange}
                placeholder="••••••••"
              />
            </Field>

            <div className="grid grid-cols-2 gap-3">
              <Field label="College" htmlFor="college">
                <Input
                  id="college"
                  name="college"
                  value={form.college}
                  onChange={handleChange}
                  placeholder="Optional"
                />
              </Field>
              <Field label="Branch" htmlFor="branch">
                <Input
                  id="branch"
                  name="branch"
                  value={form.branch}
                  onChange={handleChange}
                  placeholder="Optional"
                />
              </Field>
            </div>

            <Field label="Graduation year" htmlFor="graduationYear">
              <Input
                id="graduationYear"
                name="graduationYear"
                type="number"
                min={CURRENT_YEAR - 5}
                max={CURRENT_YEAR + 6}
                value={form.graduationYear}
                onChange={handleChange}
                placeholder="Optional"
              />
            </Field>

            <Button type="submit" isLoading={isLoading} className="w-full">
              Create account
            </Button>
          </form>

          <p className="text-center text-sm text-ink2 mt-6">
            Already have an account?{" "}
            <Link to="/login" className="text-signal hover:underline">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
