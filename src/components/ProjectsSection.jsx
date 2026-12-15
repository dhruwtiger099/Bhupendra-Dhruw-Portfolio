import { useMemo, useState } from 'react';
import { ExternalLink, FolderKanban, Lock } from 'lucide-react';
import { PROJECT_CATEGORIES, PROFILE, PROJECTS } from '../data/portfolioData';
import { GitHubIcon } from './BrandIcons';

export function ProjectsSection() {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredProjects = useMemo(() => {
    if (selectedCategory === 'All') {
      return PROJECTS;
    }
    return PROJECTS.filter((project) => project.category === selectedCategory);
  }, [selectedCategory]);

  const categoryCounts = useMemo(() => {
    const counts = { All: PROJECTS.length };
    for (const project of PROJECTS) {
      counts[project.category] = (counts[project.category] || 0) + 1;
    }
    return counts;
  }, []);

  return (
    <section id="projects" className="jack-section">
      <div className="container">
        <div className="jack-section-header-row">
          <div className="jack-section-intro-wrap">
            <p className="jack-vertical-tag">MY WORKS</p>
            <h2 className="jack-section-title">
              Business Systems &amp; Automation Projects
            </h2>
          </div>

          <p className="jack-header-aside">
            Operational systems and internal tools I have worked on across MIS
            reporting, inventory, finance, CRM, and team workflows. These are
            private company systems without public demo dashboards or
            repositories.
          </p>
        </div>

        <a
          href={PROFILE.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="jack-github-profile-banner"
        >
          <div className="jack-github-banner-left">
            <img
              src={PROFILE.photo}
              alt={PROFILE.name}
              width="52"
              height="52"
              className="jack-github-banner-avatar"
            />
            <div>
              <div className="jack-github-banner-title">
                <GitHubIcon size={16} />
                <span>{PROFILE.name}</span>
                <span className="jack-github-handle">{PROFILE.githubHandle}</span>
              </div>
              <p className="jack-github-banner-url">{PROFILE.githubUrl}</p>
            </div>
          </div>

          <span className="jack-github-banner-cta">
            <span>View GitHub Profile</span>
            <ExternalLink size={15} aria-hidden="true" />
          </span>
        </a>

        <div
          className="jack-filter-bar"
          role="tablist"
          aria-label="Filter projects by category"
        >
          {PROJECT_CATEGORIES.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`jack-filter-btn ${isActive ? 'active' : ''}`}
                onClick={() => setSelectedCategory(category)}
              >
                <span>{category}</span>
                <span className="jack-filter-count">
                  {categoryCounts[category] ?? 0}
                </span>
              </button>
            );
          })}
        </div>

        <div className="jack-projects-grid">
          {filteredProjects.map((project) => {
            const hasPublicLinks = Boolean(project.liveUrl || project.repoUrl);

            return (
              <article key={project.id} className="jack-project-card">
                <div className="jack-project-top">
                  <span className="jack-project-icon">
                    <FolderKanban size={18} aria-hidden="true" />
                  </span>
                  <span className="jack-project-category">
                    {project.category}
                  </span>
                </div>

                <h3 className="jack-project-title">{project.title}</h3>

                {project.description ? (
                  <p className="jack-project-desc">{project.description}</p>
                ) : (
                  <p className="jack-project-note">
                    Internal business system I worked on. Public demo dashboard
                    and repository are not available.
                  </p>
                )}

                {project.technologies && project.technologies.length > 0 && (
                  <div className="jack-project-techs">
                    {project.technologies.map((tech) => (
                      <span key={tech} className="jack-tech-pill">
                        {tech}
                      </span>
                    ))}
                  </div>
                )}

                <div className="jack-project-footer">
                  {hasPublicLinks ? (
                    <div className="jack-project-links">
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="jack-project-link"
                        >
                          <ExternalLink size={14} aria-hidden="true" />
                          <span>Live Link</span>
                        </a>
                      )}
                      {project.repoUrl && (
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="jack-project-link"
                        >
                          <GitHubIcon size={14} />
                          <span>Repository</span>
                        </a>
                      )}
                    </div>
                  ) : (
                    <span className="jack-private-badge">
                      <Lock size={13} aria-hidden="true" />
                      <span>{project.visibility}</span>
                    </span>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
