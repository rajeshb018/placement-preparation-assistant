import { NavLink } from "react-router-dom";
import {
  LayoutGrid,
  FileText,
  MessageSquareText,
  Code2,
  UserRound,
  Settings as SettingsIcon,
  X,
} from "lucide-react";

const NAV_ITEMS = [
  { to: "/dashboard", label: "Dashboard", icon: LayoutGrid },
  { to: "/resume", label: "Resume Analyzer", icon: FileText },
  { to: "/interview", label: "Interview Practice", icon: MessageSquareText },
  { to: "/coding", label: "Coding Practice", icon: Code2 },
  { to: "/profile", label: "Profile", icon: UserRound },
  { to: "/settings", label: "Settings", icon: SettingsIcon },
];

export default function Sidebar({ open, onClose }) {
  return (
    <>
      {/* Mobile scrim */}
      {open && (
        <div
          className="fixed inset-0 bg-black/60 z-30 lg:hidden"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      <aside
        className={`fixed lg:sticky top-0 left-0 h-screen w-64 shrink-0 bg-surface border-r border-line z-40 transform transition-transform duration-200 lg:translate-x-0 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="h-16 flex items-center justify-between px-5 border-b border-line">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-signal-soft border border-signal/30 flex items-center justify-center">
              <div className="w-2.5 h-2.5 rounded-full bg-signal" />
            </div>
            <span className="font-display font-semibold text-white tracking-tight">
              PrepPilot<span className="text-signal">.</span>
            </span>
          </div>
          <button onClick={onClose} className="lg:hidden text-ink2 hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        <nav className="p-3 space-y-1">
          {NAV_ITEMS.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              onClick={onClose}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-signal-soft text-signal"
                    : "text-ink2 hover:text-white hover:bg-surface-raised"
                }`
              }
            >
              <Icon className="w-4 h-4" />
              {label}
            </NavLink>
          ))}
        </nav>

        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-line">
          <p className="text-[11px] font-mono text-ink2 leading-relaxed">
            Placement prep, instrumented.
            <br />
            v1.0.0
          </p>
        </div>
      </aside>
    </>
  );
}
