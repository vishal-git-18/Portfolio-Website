import { Link, useLocation } from "react-router-dom";
import { cn } from "../../lib/utils";
import { Home, Moon, Sun } from "lucide-react";
import { useTheme } from "../../lib/theme";

const links = [
  { to: "/about", label: "About" },
  { to: "/projects", label: "Projects" },
  { to: "/experience", label: "Experience" },
  { to: "/resume", label: "Resume" },
];

export default function Navbar() {
  const location = useLocation();
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  return (
    <header className="w-full flex justify-between items-center px-8 md:px-20 pt-6 pb-2 bg-background">
      {/* Left: Home Icon */}
      <Link
        to="/"
        className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors duration-200"
      >
        <Home className="w-5 h-5" />
      </Link>

      {/* Right: Navigation links */}
      <nav className="flex items-center gap-8 md:gap-10">
        {links.map(({ to, label }) => (
          <Link
            key={to}
            to={to}
            className={cn(
              "text-sm md:text-base font-medium text-muted-foreground hover:text-foreground transition-colors duration-200",
              location.pathname === to &&
                "text-foreground font-semibold underline underline-offset-4"
            )}
          >
            {label}
          </Link>
        ))}

        {/* Theme toggle */}
        <button
          type="button"
          onClick={toggleTheme}
          aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
          title={isDark ? "Switch to light theme" : "Switch to dark theme"}
          className="text-muted-foreground hover:text-foreground transition-colors duration-200"
        >
          {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
        </button>
      </nav>
    </header>
  );
}
