import { GraduationCap } from 'lucide-react';
import { EDUCATION } from '../data/portfolioData';

export function EducationSection() {
  return (
    <section id="education" className="jack-section">
      <div className="container">
        <div className="jack-section-intro-wrap">
          <p className="jack-vertical-tag">EDUCATION</p>
          <h2 className="jack-section-title">Academic Qualification</h2>
        </div>

        <div className="jack-education-grid">
          {EDUCATION.map((edu) => (
            <article key={edu.id} className="jack-education-card">
              <div className="jack-education-icon">
                <GraduationCap size={24} aria-hidden="true" />
              </div>
              <div className="jack-education-body">
                {edu.year && <span className="jack-period-pill">{edu.year}</span>}
                <h3 className="jack-timeline-role">{edu.degree}</h3>
                <p className="jack-timeline-company">{edu.institution}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
