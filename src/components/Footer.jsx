import { ArrowUp } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

const CURRENT_YEAR = new Date().getFullYear();

export function Footer({ onBackToTop, showGoTop }) {
  return (
    <>
      <footer className="jack-footer">
        <div className="container jack-footer-inner">
          <a
            href="#hero"
            className="jack-logo"
            onClick={(e) => {
              e.preventDefault();
              onBackToTop();
            }}
          >
            <span>{PROFILE.brandName}</span>
            <span className="logo-dot">.</span>
          </a>

          <p className="jack-copyright">
            &copy; {CURRENT_YEAR} <span>{PROFILE.name}</span>. All rights
            reserved.
          </p>
        </div>
      </footer>

      <button
        type="button"
        className={`jack-go-top ${showGoTop ? 'is-visible' : ''}`}
        onClick={onBackToTop}
        aria-label="Go to top"
      >
        <ArrowUp size={18} aria-hidden="true" />
      </button>
    </>
  );
}
