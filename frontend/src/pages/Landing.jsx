import { Link } from "react-router-dom";
import { FileText, MessageSquareText, Code2, ArrowRight, Gauge } from "lucide-react";
import PublicNavbar from "../components/layout/PublicNavbar";
import Footer from "../components/layout/Footer";
import ReadinessDial from "../components/ui/ReadinessDial";

const MODULES = [
  {
    icon: FileText,
    title: "Resume Analyzer",
    copy: "Upload a PDF and get a deterministic ATS score broken down by keyword match, section completeness, and formatting — plus AI suggestions.",
  },
  {
    icon: MessageSquareText,
    title: "Interview Practice",
    copy: "Answer HR, technical, and company-specific questions. Every answer comes back with a score, strengths, and what to improve.",
  },
  {
    icon: Code2,
    title: "Coding Practice",
    copy: "Work through questions by difficulty and topic, track attempts and solved counts, and build a visible streak.",
  },
];

export default function Landing() {
  return (
    <div className="min-h-screen flex flex-col">
      <PublicNavbar />

      <main className="flex-1">
        {/* Hero */}
        <section className="relative overflow-hidden">
          <div className="absolute inset-0 bg-grid-fade" />
          <div className="max-w-6xl mx-auto px-5 lg:px-8 pt-20 pb-24 relative">
            <div className="grid lg:grid-cols-2 gap-14 items-center">
              <div>
                <span className="eyebrow">Placement prep, instrumented</span>
                <h1 className="mt-4 text-4xl sm:text-5xl font-display font-semibold leading-[1.08] tracking-tight">
                  One cockpit for your <span className="text-signal">resume</span>,{" "}
                  <span className="text-signal">interviews</span>, and{" "}
                  <span className="text-signal">code</span>.
                </h1>
                <p className="mt-5 text-ink2 text-base leading-relaxed max-w-lg">
                  PrepPilot tracks the three things that actually move a placement outcome —
                  ATS-readable resume, interview answers, and DSA reps — and reports back with
                  real numbers instead of vague encouragement.
                </p>
                <div className="mt-8 flex items-center gap-3">
                  <Link to="/register" className="btn-primary text-sm px-5 py-3">
                    Start prepping <ArrowRight className="w-4 h-4" />
                  </Link>
                  <Link to="/login" className="btn-secondary text-sm px-5 py-3">
                    Sign in
                  </Link>
                </div>
              </div>

              <div className="relative flex items-center justify-center">
                <div className="panel p-8 w-full max-w-sm">
                  <div className="flex items-center justify-between mb-6">
                    <span className="eyebrow flex items-center gap-1.5">
                      <Gauge className="w-3.5 h-3.5" /> Readiness
                    </span>
                    <span className="text-xs font-mono text-ink2">this week</span>
                  </div>
                  <div className="flex items-center justify-around">
                    <ReadinessDial value={78} sublabel="Resume" size={104} tone="signal" />
                    <ReadinessDial value={64} sublabel="Interview" size={104} tone="info" />
                  </div>
                  <div className="mt-6 grid grid-cols-3 gap-3 text-center">
                    <div>
                      <p className="font-mono text-lg font-semibold text-ok">14</p>
                      <p className="text-[10px] uppercase tracking-wide text-ink2">Easy</p>
                    </div>
                    <div>
                      <p className="font-mono text-lg font-semibold text-signal">9</p>
                      <p className="text-[10px] uppercase tracking-wide text-ink2">Medium</p>
                    </div>
                    <div>
                      <p className="font-mono text-lg font-semibold text-bad">3</p>
                      <p className="text-[10px] uppercase tracking-wide text-ink2">Hard</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Modules */}
        <section className="max-w-6xl mx-auto px-5 lg:px-8 py-8">
          <div className="grid md:grid-cols-3 gap-5">
            {MODULES.map(({ icon: Icon, title, copy }) => (
              <div key={title} className="panel p-6">
                <div className="w-10 h-10 rounded-xl bg-signal-soft border border-signal/30 flex items-center justify-center mb-4">
                  <Icon className="w-5 h-5 text-signal" />
                </div>
                <h3 className="font-display font-semibold text-white mb-2">{title}</h3>
                <p className="text-sm text-ink2 leading-relaxed">{copy}</p>
              </div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="max-w-6xl mx-auto px-5 lg:px-8 py-16">
          <div className="panel p-10 text-center bg-surface-raised">
            <h2 className="font-display text-2xl font-semibold mb-3">
              Your next round starts with a number, not a guess.
            </h2>
            <p className="text-ink2 max-w-md mx-auto mb-7">
              Create a free account and get your first resume score in under two minutes.
            </p>
            <Link to="/register" className="btn-primary text-sm px-6 py-3 inline-flex">
              Get started <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
