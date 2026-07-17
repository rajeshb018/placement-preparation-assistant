import { AlertTriangle, CheckCircle2, Info } from "lucide-react";

const CONFIG = {
  error: { icon: AlertTriangle, classes: "bg-bad/10 border-bad/30 text-bad" },
  success: { icon: CheckCircle2, classes: "bg-ok/10 border-ok/30 text-ok" },
  info: { icon: Info, classes: "bg-info/10 border-info/30 text-info" },
};

export default function Alert({ type = "error", children, className = "" }) {
  const { icon: Icon, classes } = CONFIG[type] || CONFIG.info;
  return (
    <div className={`flex items-start gap-2.5 rounded-xl border px-4 py-3 text-sm ${classes} ${className}`}>
      <Icon className="w-4 h-4 mt-0.5 shrink-0" />
      <span>{children}</span>
    </div>
  );
}
