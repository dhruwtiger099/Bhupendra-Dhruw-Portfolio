import { ArrowRight, Briefcase } from 'lucide-react';
import { EXPERIENCES } from '../data/portfolioData';

export function ExperienceSection() {
  return (
    <section id="experience" className="jack-section">
      <div className="container">
        <div className="jack-section-intro-wrap">
          <p className="jack-vertical-tag">EXPERIENCE</p>
          <h2 className="jack-section-title">Professional Journey</h2>
        </div>

        <ol className="jack-timeline">
          {EXPERIENCES.map((exp) => (
            <li key={exp.id} className="jack-timeline-item">
              <div className="jack-timeline-marker" aria-hidden="true">
                <Briefcase size={16} />
              </div>

              <div className="jack-timeline-card">
                <div className="jack-timeline-top">
                  <div>
                    <h3 className="jack-timeline-role">{exp.role}</h3>
                    <p className="jack-timeline-company">{exp.company}</p>
                  </div>

                  <div className="jack-timeline-badges">
                    <span className="jack-period-pill">{exp.period}</span>
                    {exp.status === 'Current' && (
                      <span className="jack-current-pill">Current</span>
                    )}
                  </div>
                </div>

                {exp.progression && (
                  <div className="jack-progression-box">
                    <span className="jack-progression-title">
                      Career Progression:
                    </span>
                    <div className="jack-progression-flow">
                      {exp.progression.map((step, index) => (
                        <span key={step} className="jack-progression-step">
                          <span>{step}</span>
                          {index < exp.progression.length - 1 && (
                            <ArrowRight size={13} aria-hidden="true" />
                          )}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                <ul className="jack-resp-list">
                  {exp.responsibilities.map((item) => (
                    <li key={item} className="jack-resp-item">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
