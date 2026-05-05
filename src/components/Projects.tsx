import { FiArrowUpRight, FiCpu } from 'react-icons/fi';
import type { PortfolioCopy } from '../data';
import '../styles/Projects.css';

interface ProjectsProps {
  copy: PortfolioCopy['projects'];
}

export function Projects({ copy }: ProjectsProps) {
  return (
    <div className="projects-page page-content">
      <div className="projects-container">
        <div className="section-header">
          <span className="section-label">{copy.label}</span>
          <h2 id="projects-title">{copy.title}</h2>
          <p className="section-description">{copy.description}</p>
        </div>

        <div className="projects-grid">
          {copy.items.map((project) => (
            <a key={project.title} href={project.link} target="_blank" rel="noopener noreferrer" className="project-card">
              <div className="project-topline">
                <span className="project-icon">
                  <FiCpu aria-hidden="true" />
                </span>
                <span className="project-impact">{project.impact}</span>
              </div>
              <div className="project-header">
                <h3>{project.title}</h3>
                <FiArrowUpRight aria-hidden="true" />
              </div>
              <p className="project-description">{project.description}</p>
              <div className="project-tags">
                {project.tags.map((tag) => (
                  <span key={tag} className="tag">
                    {tag}
                  </span>
                ))}
              </div>
              <span className="project-link-label">{copy.openLabel}</span>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
