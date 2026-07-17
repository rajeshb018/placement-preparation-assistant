import { Loader2 } from "lucide-react";

export default function Loader({ label = "Loading…", fullscreen = false, className = "" }) {
  const content = (
    <div className={`flex flex-col items-center justify-center gap-3 text-ink2 ${className}`}>
      <Loader2 className="w-6 h-6 animate-spin text-signal" />
      <span className="text-sm font-mono">{label}</span>
    </div>
  );

  if (fullscreen) {
    return <div className="min-h-[60vh] flex items-center justify-center">{content}</div>;
  }
  return content;
}
