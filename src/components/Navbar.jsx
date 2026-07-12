import { Moon, Sun } from "lucide-react";

export default function Navbar({ theme, onToggleTheme }) {
  const isDark = theme === "dark";

  return (
    <header className="navbar">
      <div className="nav-inner container">
        <span className="brand">
          <span className="dots" aria-hidden="true">
            <i></i>
            <i></i>
            <i></i>
          </span>
          abdul<span className="brand-accent">.tasks</span>
        </span>

        <button
          type="button"
          className="theme-toggle"
          onClick={onToggleTheme}
          aria-pressed={isDark}
          aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
        >
          {isDark ? <Sun size={16} /> : <Moon size={16} />}
        </button>
      </div>
    </header>
  );
}
