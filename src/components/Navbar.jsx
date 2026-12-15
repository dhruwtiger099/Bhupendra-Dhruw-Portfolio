import { useEffect, useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { NAV_ITEMS, PROFILE } from '../data/portfolioData';
import { GitHubIcon } from './BrandIcons';

export function Navbar({ activeSection, onNavigate, theme, onToggleTheme }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 16);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (event, id) => {
    event.preventDefault();
    setMobileMenuOpen(false);
    onNavigate(id);
  };

  return (
    <header className={`jack-header ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="container jack-header-inner">
        <a
          href="#hero"
          className="jack-logo"
          onClick={(e) => handleLinkClick(e, 'hero')}
        >
          <span>{PROFILE.brandName}</span>
          <span className="logo-dot">.</span>
        </a>

        <nav className="jack-desktop-nav" aria-label="Primary navigation">
          <ul className="jack-nav-list">
            {NAV_ITEMS.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className={`jack-nav-link ${
                    activeSection === item.id ? 'active' : ''
                  }`}
                  onClick={(e) => handleLinkClick(e, item.id)}
                >
                  {item.label}
                  <span className="nav-dot">.</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="jack-header-actions">
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="jack-header-github"
            aria-label="Open GitHub profile in new tab"
            title={`GitHub (${PROFILE.githubHandle})`}
          >
            <GitHubIcon size={17} />
          </a>

          <button
            type="button"
            className={`theme-toggle-pill ${
              theme === 'light' ? 'is-light' : ''
            }`}
            onClick={onToggleTheme}
            aria-label={
              theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'
            }
            title={theme === 'dark' ? 'Light mode' : 'Dark mode'}
          >
            <span className="theme-toggle-thumb">
              {theme === 'dark' ? (
                <Moon size={13} aria-hidden="true" />
              ) : (
                <Sun size={13} aria-hidden="true" />
              )}
            </span>
          </button>

          <button
            type="button"
            className="jack-mobile-toggle"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-drawer"
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
          >
            {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      <nav
        id="mobile-drawer"
        className={`jack-mobile-nav ${mobileMenuOpen ? 'is-open' : ''}`}
        aria-label="Mobile navigation"
      >
        <ul className="jack-mobile-list">
          {NAV_ITEMS.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                className={`jack-mobile-link ${
                  activeSection === item.id ? 'active' : ''
                }`}
                onClick={(e) => handleLinkClick(e, item.id)}
              >
                {item.label}
                <span className="nav-dot">.</span>
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
