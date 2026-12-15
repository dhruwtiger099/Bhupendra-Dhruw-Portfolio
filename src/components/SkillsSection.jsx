import { useMemo, useState } from 'react';
import { SKILLS } from '../data/portfolioData';
import { IconLookup } from './IconLookup';

const SKILL_TABS = ['All', 'MIS & Data', 'Dev & Tools'];

export function SkillsSection() {
  const [activeTab, setActiveTab] = useState('All');

  const visibleSkills = useMemo(() => {
    if (activeTab === 'All') return SKILLS;
    return SKILLS.filter((skill) => skill.group === activeTab);
  }, [activeTab]);

  return (
    <section id="skills" className="jack-section">
      <div className="container jack-two-col jack-skills-layout">
        <div className="jack-content-col">
          <div className="jack-section-intro-wrap">
            <p className="jack-vertical-tag">MY SKILLS</p>
            <h2 className="jack-section-title">
              What My Automation &amp; Development Skills Include?
            </h2>
          </div>

          <p className="jack-body-copy">
            I combine spreadsheet engineering, Google Apps Script automation,
            MIS reporting, and modern React development to build practical
            internal systems and operational dashboards.
          </p>

          <div
            className="jack-skills-toggle"
            role="tablist"
            aria-label="Filter skills"
          >
            {SKILL_TABS.map((tab) => (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={activeTab === tab}
                className={`jack-toggle-btn ${
                  activeTab === tab ? 'active' : ''
                }`}
                onClick={() => setActiveTab(tab)}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        <div className="jack-skills-grid">
          {visibleSkills.map((skill) => (
            <div key={skill.name} className="jack-skill-card">
              <div className="jack-skill-icon">
                <IconLookup name={skill.icon} size={24} />
              </div>
              <span className="jack-skill-name">{skill.name}</span>
              <span className="jack-skill-group">{skill.group}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
