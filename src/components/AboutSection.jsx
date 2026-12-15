import { useState } from 'react';
import {
  Download,
  ExternalLink,
  GraduationCap,
  Info,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import { ABOUT, PROFILE } from '../data/portfolioData';
import { GitHubIcon } from './BrandIcons';
import { IconLookup } from './IconLookup';

export function AboutSection({ onNavigate }) {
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
    <section id="about" className="jack-section">
      <div className="container jack-two-col">
        {/* Left: Compact Profile Card */}
        <aside className="jack-profile-card" aria-label="Profile overview">
          <div className="jack-profile-top">
            <div className="jack-profile-avatar">
              <img
                src={PROFILE.photo}
                alt={PROFILE.name}
                width="96"
                height="112"
              />
            </div>
            <div>
              <h3 className="jack-profile-name">{PROFILE.name}</h3>
              <p className="jack-profile-role">{PROFILE.title}</p>
              <p className="jack-profile-sub">{PROFILE.subtitle}</p>
            </div>
          </div>

          <div className="jack-profile-divider" />

          <ul className="jack-profile-meta">
            <li>
              <MapPin size={15} aria-hidden="true" />
              <span>{PROFILE.location}</span>
            </li>
            <li>
              <Phone size={15} aria-hidden="true" />
              <a href={`tel:+91${PROFILE.phoneRaw}`}>{PROFILE.phone}</a>
            </li>
            <li>
              <Mail size={15} aria-hidden="true" />
              <a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>
            </li>
            <li>
              <GraduationCap size={15} aria-hidden="true" />
              <span>
                PGDCA (Pt. RaviShanker University) &bull; B.Tech Civil, CSVTU (2022)
              </span>
            </li>
            <li>
              <GitHubIcon size={15} />
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                {PROFILE.githubHandle}
              </a>
            </li>
          </ul>

          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="jack-profile-github-btn"
          >
            <GitHubIcon size={17} />
            <span className="jack-profile-github-text">
              <strong>GitHub Profile</strong>
              <span>{PROFILE.githubHandle}</span>
            </span>
            <ExternalLink size={15} aria-hidden="true" />
          </a>
        </aside>

        {/* Right: Jack-style Vertical Tag + Narrative + CTAs */}
        <div className="jack-content-col">
          <div className="jack-section-intro-wrap">
            <p className="jack-vertical-tag">{ABOUT.sectionTag}</p>
            <h2 className="jack-section-title">{ABOUT.heading}</h2>
          </div>

          <p className="jack-body-copy">{ABOUT.summary}</p>

          <div className="jack-btn-group">
            <button
              type="button"
              className="jack-btn jack-btn-primary"
              onClick={() => onNavigate('contact')}
            >
              HIRE ME
            </button>
            <button
              type="button"
              className="jack-btn jack-btn-outline"
              onClick={handleResumeDownload}
              disabled={checkingResume}
            >
              <Download size={16} aria-hidden="true" />
              <span>
                {checkingResume ? 'CHECKING...' : 'DOWNLOAD CV'}
              </span>
            </button>
          </div>

          {resumeStatus && (
            <div
              className={`jack-inline-notice ${
                resumeStatus.type === 'success' ? 'is-success' : 'is-info'
              }`}
              role="status"
            >
              <Info size={16} aria-hidden="true" />
              <span>{resumeStatus.message}</span>
            </div>
          )}

          <div className="jack-focus-grid">
            {ABOUT.highlights.map((item) => (
              <article key={item.id} className="jack-focus-card">
                <div className="jack-focus-icon">
                  <IconLookup name={item.icon} size={20} />
                </div>
                <div>
                  <h3 className="jack-focus-title">{item.title}</h3>
                  <p className="jack-focus-desc">{item.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
