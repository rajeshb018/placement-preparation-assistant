import { useState, useRef, useEffect } from "react";
import { Menu, ChevronDown, LogOut, UserRound } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";

export default function Topbar({ onMenuClick, title }) {
  const { user, logout } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    function handleClickOutside(e) {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const initials = (user?.name || "?")
    .split(" ")
    .map((p) => p[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <header className="h-16 border-b border-line bg-ink/80 backdrop-blur sticky top-0 z-20 flex items-center justify-between px-4 lg:px-6">
      <div className="flex items-center gap-3">
        <button onClick={onMenuClick} className="lg:hidden text-ink2 hover:text-white">
          <Menu className="w-5 h-5" />
        </button>
        {title && <h1 className="font-display font-semibold text-lg">{title}</h1>}
      </div>

      <div className="relative" ref={menuRef}>
        <button
          onClick={() => setMenuOpen((o) => !o)}
          className="flex items-center gap-2.5 rounded-xl px-2 py-1.5 hover:bg-surface-raised transition-colors"
        >
          <div className="w-8 h-8 rounded-full bg-signal-soft border border-signal/30 flex items-center justify-center text-xs font-semibold text-signal">
            {initials}
          </div>
          <span className="hidden sm:block text-sm text-white font-medium">{user?.name}</span>
          <ChevronDown className="w-4 h-4 text-ink2" />
        </button>

        {menuOpen && (
          <div className="absolute right-0 mt-2 w-48 panel py-1.5 z-30">
            <Link
              to="/profile"
              onClick={() => setMenuOpen(false)}
              className="flex items-center gap-2.5 px-3.5 py-2 text-sm text-ink2 hover:text-white hover:bg-surface-raised"
            >
              <UserRound className="w-4 h-4" />
              Profile
            </Link>
            <button
              onClick={handleLogout}
              className="w-full flex items-center gap-2.5 px-3.5 py-2 text-sm text-bad hover:bg-bad/10"
            >
              <LogOut className="w-4 h-4" />
              Sign out
            </button>
          </div>
        )}
      </div>
    </header>
  );
}
