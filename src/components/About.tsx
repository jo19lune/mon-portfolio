import { FiCheckCircle, FiCloud, FiMonitor, FiServer } from 'react-icons/fi';
import type { IconType } from 'react-icons';
import type { PortfolioCopy, SkillGroupId } from '../data';
import '../styles/About.css';

const stackIcons: Record<SkillGroupId, IconType> = {
  frontend: FiMonitor,
  backend: FiServer,
  infrastructure: FiCloud,
};

interface AboutProps {
  copy: PortfolioCopy['about'];
}

export function About({ copy }: AboutProps) {
  return (
    <div className="about-page page-content">
      <div className="about-container">
        <div className="about-intro">
          <span className="section-label">About</span>
          <h1 id="about-title">{copy.title}</h1>
          <div className="about-copy">
            {copy.paragraphs.map((paragraph) => (
              <p className="about-bio" key={paragraph}>
                <FiCheckCircle aria-hidden="true" />
                <span>{paragraph}</span>
              </p>
            ))}
          </div>
        </div>

        <div className="tech-stack">
          <h2>{copy.stackTitle}</h2>
          <div className="stack-grid">
            {copy.skillGroups.map((group) => {
              const Icon = stackIcons[group.id];

              return (
                <article className="stack-category" key={group.id}>
                  <div className="stack-icon">
                    <Icon aria-hidden="true" />
                  </div>
                  <h3>{group.title}</h3>
                  <p>{group.description}</p>
                  <ul>
                    {group.skills.map((skill) => (
                      <li key={skill.name}>
                        <span className="skill-bullet" aria-hidden="true" />
                        <span>{skill.name}</span>
                        <small>{skill.level}</small>
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>
        </div>

        <div className="methodology">
          <h2>{copy.methodologyTitle}</h2>
          <div className="methodology-content">
            <p className="methodology-text">{copy.methodology}</p>
            <div className="methodology-stats">
              {copy.stats.map((stat) => (
                <div className="stat" key={`${stat.value}-${stat.label}`}>
                  <div className="stat-number">{stat.value}</div>
                  <div className="stat-label">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
