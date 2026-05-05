import { FiDownload, FiFolder, FiGlobe, FiHome, FiMail, FiMoon, FiSun, FiUser } from 'react-icons/fi';
import type { IconType } from 'react-icons';
import type { Language, NavigationItem, PageId, PortfolioCopy, Theme } from '../data';
import '../styles/Navigation.css';

const navIcons: Record<PageId, IconType> = {
  home: FiHome,
  projects: FiFolder,
  about: FiUser,
  contact: FiMail,
};

interface NavigationProps {
  currentPage: PageId;
  items: NavigationItem[];
  labels: PortfolioCopy['controls'];
  language: Language;
  siteLabel: string;
  theme: Theme;
  onNavigate: (pageId: PageId) => void;
  onToggleLanguage: () => void;
  onToggleTheme: () => void;
}

export function Navigation({
  currentPage,
  items,
  labels,
  language,
  siteLabel,
  theme,
  onNavigate,
  onToggleLanguage,
  onToggleTheme,
}: NavigationProps) {
  const ThemeIcon = theme === 'dark' ? FiSun : FiMoon;
  const nextThemeLabel = theme === 'dark' ? labels.themeToLight : labels.themeToDark;
  const nextLanguage = language === 'en' ? 'EN' : 'FR';

  return (
    <nav className="main-navigation" aria-label="Navigation principale">
      <div className="nav-container">
        <button className="logo" onClick={() => onNavigate('home')} type="button">
          {siteLabel}
        </button>

        <div className="nav-menu">
          {items.map((item) => {
            const Icon = navIcons[item.id];

            return (
              <button
                key={item.id}
                className={`nav-item ${currentPage === item.id ? 'active' : ''}`}
                onClick={() => onNavigate(item.id)}
                aria-current={currentPage === item.id ? 'page' : undefined}
                type="button"
              >
                <Icon aria-hidden="true" />
                <span className="nav-item-label">{item.label}</span>
              </button>
            );
          })}
        </div>

        <div className="nav-actions">
          <button className="icon-action" onClick={onToggleTheme} aria-label={nextThemeLabel} type="button">
            <ThemeIcon aria-hidden="true" />
          </button>
          <button className="language-toggle" onClick={onToggleLanguage} aria-label={labels.language} type="button">
            <FiGlobe aria-hidden="true" />
            <span>{nextLanguage}</span>
          </button>
          <a className="resume-btn" href="/cv.pdf" download>
            <FiDownload aria-hidden="true" />
            <span>{labels.resume}</span>
          </a>
        </div>
      </div>
    </nav>
  );
}
