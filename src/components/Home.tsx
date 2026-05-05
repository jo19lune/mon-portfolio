import { FaGithub, FaLinkedinIn } from 'react-icons/fa';
import { FiArrowDown, FiArrowRight, FiMail } from 'react-icons/fi';
import type { ContactInfo, PageId, PortfolioCopy } from '../data';
import '../styles/Home.css';

interface HomeProps {
  copy: PortfolioCopy['home'];
  contact: ContactInfo;
  onNavigate: (pageId: PageId) => void;
}

export function Home({ copy, contact, onNavigate }: HomeProps) {
  return (
    <div className="home-page page-content">
      <div className="home-ambient" aria-hidden="true" />
      <div className="home-container">
        <div className="hero-content">
          <div className="profile-card" aria-label="Profile portrait">
            <div className="profile-image">
              <img src="/mon-logo.svg" alt={copy.name} />
            </div>
            <div className="availability-chip">Open to build</div>
          </div>

          <div className="hero-text">
            <span className="hero-eyebrow">{copy.eyebrow}</span>
            <h1 id="home-title" className="display-text">
              {copy.name}
            </h1>
            <p className="role-text">{copy.role}</p>
            <p className="bio-text">{copy.bio}</p>

            <div className="cta-buttons">
              <button className="btn btn-primary" onClick={() => onNavigate('projects')} type="button">
                {copy.primaryCta}
                <FiArrowRight aria-hidden="true" />
              </button>
              <button className="btn btn-secondary" onClick={() => onNavigate('contact')} type="button">
                {copy.secondaryCta}
              </button>
            </div>

            <div className="social-links" aria-label="Social links">
              <a href={contact.github} target="_blank" rel="noopener noreferrer" title="GitHub">
                <FaGithub aria-hidden="true" />
                <span>GitHub</span>
              </a>
              <a href={contact.linkedin} target="_blank" rel="noopener noreferrer" title="LinkedIn">
                <FaLinkedinIn aria-hidden="true" />
                <span>LinkedIn</span>
              </a>
              <a href={`mailto:${contact.email}`} title="Email">
                <FiMail aria-hidden="true" />
                <span>Email</span>
              </a>
            </div>
          </div>
        </div>

        <div className="hero-stats" aria-label="Portfolio highlights">
          {copy.stats.map((stat) => (
            <div className="hero-stat" key={`${stat.value}-${stat.label}`}>
              <strong>{stat.value}</strong>
              <span>{stat.label}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="scroll-indicator" aria-hidden="true">
        <span>{copy.scroll}</span>
        <FiArrowDown />
      </div>
    </div>
  );
}
