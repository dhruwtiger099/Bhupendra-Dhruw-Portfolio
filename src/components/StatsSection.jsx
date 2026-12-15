import { Briefcase, ChevronRight, Cpu, Layers } from 'lucide-react';
import { STATS } from '../data/portfolioData';

const STAT_ICONS = {
  Layers,
  Briefcase,
  Cpu,
};

export function StatsSection({ onNavigate }) {
  return (
    <section className="jack-stats-section" aria-label="Portfolio highlights">
      <div className="container">
        <ul className="jack-stats-grid">
          {STATS.map((stat) => {
            const Icon = STAT_ICONS[stat.icon] || Layers;
            return (
              <li key={stat.id}>
                <button
                  type="button"
                  className="jack-stat-card"
                  onClick={() => onNavigate(stat.targetId)}
                >
                  <span className="jack-stat-icon">
                    <Icon size={24} aria-hidden="true" />
                  </span>
                  <span className="jack-stat-body">
                    <strong className="jack-stat-value">{stat.value}</strong>
                    <span className="jack-stat-label">{stat.label}</span>
                  </span>
                  <ChevronRight
                    size={18}
                    className="jack-stat-arrow"
                    aria-hidden="true"
                  />
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
