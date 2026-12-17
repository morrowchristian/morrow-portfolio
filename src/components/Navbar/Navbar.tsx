// src/components/Navbar/Navbar.tsx — top bar for the single-page
// portfolio: brand (square monogram), the résumé download button,
// GitHub and LinkedIn links, and a light/dark theme toggle, full
// viewport width. The sidebar is the navigation, so there is no
// menu here. (The old /portfolio, /resume, and /contact routes and
// their page menu were removed; unknown routes redirect to "/".)
import "./Navbar.css";
import { Link } from "react-router-dom";
import { FaGithub, FaLinkedin, FaMoon, FaSun } from "react-icons/fa";
import { useScrollOffset } from "../../hooks/useScrollOffset";
import type { Theme } from "../../hooks/useTheme";

interface NavbarProps {
  theme: Theme;
  onToggleTheme: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ theme, onToggleTheme }) => {
  const isScrolled = useScrollOffset(24);

  return (
    <header
      className={`navbar navbar--full${isScrolled ? " navbar--scrolled" : ""}`}
    >
      <div className="navbar__inner">
        <Link to="/" className="navbar__brand" aria-label="Christian Morrow — home">
          <span className="navbar__monogram">CM</span>
          <span className="navbar__brand-text">
            <span className="navbar__brand-name">Christian Morrow</span>
            <span className="navbar__brand-subtitle">Full-Stack Software Engineer</span>
          </span>
        </Link>

        <div className="navbar__right">
          <a className="navbar__resume" href="/resume.pdf" download>
            <span className="navbar__resume-label">Download résumé</span>
            <span className="navbar__resume-label-short">Résumé</span>
          </a>
          <div className="navbar__socials" aria-label="Social links">
            <span className="navbar__socials-divider" aria-hidden="true" />
            <a
              href="https://github.com/morrowchristian"
              target="_blank"
              rel="noreferrer"
              className="navbar__social"
              aria-label="GitHub"
            >
              <FaGithub />
            </a>
            <a
              href="https://linkedin.com/in/morrowchristian"
              target="_blank"
              rel="noreferrer"
              className="navbar__social"
              aria-label="LinkedIn"
            >
              <FaLinkedin />
            </a>
          </div>
          <button
            type="button"
            className="navbar__theme-toggle"
            onClick={onToggleTheme}
            aria-label={
              theme === "dark" ? "Switch to light theme" : "Switch to dark theme"
            }
            title={theme === "dark" ? "Light theme" : "Dark theme"}
          >
            {theme === "dark" ? <FaSun aria-hidden="true" /> : <FaMoon aria-hidden="true" />}
          </button>
        </div>
      </div>
    </header>
  );
};
