import { useState } from 'react';
import { Download, Info, Mail, Phone } from 'lucide-react';
import heroSplash from '../assets/hero-splash.png';
import heroPortrait from '../assets/bhupendra-hero-cutout.png';
import { HERO, PROFILE } from '../data/portfolioData';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';

export function HeroSection({ onNavigate }) {
  const [resumeStatus, setResumeStatus] = useState(null);
  const [checkingResume, setCheckingResume] = useState(false);

  const handleResumeDownload = async () => {
    if (checkingResume) return;
    setCheckingResume(true);
    setResumeStatus(null);

    try {
      const response = await fetch(PROFILE.resumePdfPath, { method: 'HEAD' });
      const contentType = response.headers.get('content-type') || '';

      if (response.ok && contentType.toLowerCase().includes('pdf')) {
        const link = document.createElement('a');
        link.href = PROFILE.resumePdfPath;
        link.download = PROFILE.resumeFileName;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        setResumeStatus({
          type: 'success',
          message: 'Resume download started.',
        });
      } else {
        setResumeStatus({
          type: 'info',
          message:
            'Resume PDF not added yet. Place Bhupendra-Dhruw-Resume.pdf inside public/ to enable download.',
        });
      }
    } catch {
      setResumeStatus({
        type: 'info',
        message:
          'Resume PDF not added yet. Place Bhupendra-Dhruw-Resume.pdf inside public/ to enable download.',
      });
    } finally {
      setCheckingResume(false);
    }
  };

  return (
    <section id="hero" className="jack-hero">
      <div className="jack-hero-stage">
        {/* Paint splash background */}
        <div className="jack-hero-splash" aria-hidden="true">
          <img src={heroSplash} alt="" className="jack-splash-img" />
        </div>

        {/* Blended centered transparent portrait cutout */}
        <figure className="jack-hero-portrait-wrap">
          <img
            src={heroPortrait}
            alt={PROFILE.name}
            className="jack-hero-portrait"
          />
        </figure>

        {/* Headline & CTA placed cleanly below face/collar over lower fade */}
        <div className="jack-hero-content">
          <p className="jack-hero-eyebrow">{HERO.eyebrow}</p>
          <h1 className="jack-hero-title">
            {HERO.headlineLine1}
            <br />
            {HERO.headlineLine2}
          </h1>

          <div className="jack-hero-actions">
            <button
              type="button"
              className="jack-hero-btn"
              onClick={() => onNavigate('contact')}
            >
              GET IN TOUCH
            </button>

            <button
              type="button"
              className="jack-hero-btn jack-hero-btn-secondary"
              onClick={handleResumeDownload}
              disabled={checkingResume}
            >
              <Download size={15} aria-hidden="true" />
              <span>{checkingResume ? 'CHECKING...' : 'RESUME'}</span>
            </button>
          </div>

          {resumeStatus && (
            <div
              className={`jack-hero-notice ${
                resumeStatus.type === 'success' ? 'is-success' : 'is-info'
              }`}
              role="status"
            >
              <Info size={15} aria-hidden="true" />
              <span>{resumeStatus.message}</span>
            </div>
          )}
        </div>
      </div>

      {/* Left vertical social rail */}
      <ul className="jack-hero-social" aria-label="Quick contact links">
        <li>
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="jack-hero-social-link"
            aria-label="GitHub"
            title="GitHub"
          >
            <GitHubIcon size={16} />
          </a>
        </li>
        <li>
          <a
            href={`mailto:${PROFILE.email}`}
            className="jack-hero-social-link"
            aria-label="Email"
            title={PROFILE.email}
          >
            <Mail size={16} aria-hidden="true" />
          </a>
        </li>
        <li>
          <a
            href={`tel:+91${PROFILE.phoneRaw}`}
            className="jack-hero-social-link"
            aria-label="Phone"
            title={PROFILE.phone}
          >
            <Phone size={16} aria-hidden="true" />
          </a>
        </li>
        {PROFILE.linkedinUrl && (
          <li>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="jack-hero-social-link"
              aria-label="LinkedIn"
              title="LinkedIn"
            >
              <LinkedInIcon size={16} />
            </a>
          </li>
        )}
      </ul>

      {/* Right vertical SCROLL indicator */}
      <a
        href="#about"
        className="jack-scroll-down"
        onClick={(e) => {
          e.preventDefault();
          onNavigate('about');
        }}
      >
        SCROLL
      </a>
    </section>
  );
}
