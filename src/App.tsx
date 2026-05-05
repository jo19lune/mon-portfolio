import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { About } from './components/About';
import { Contact } from './components/Contact';
import { Home } from './components/Home';
import { Navigation } from './components/Navigation';
import { Projects } from './components/Projects';
import { contact, pageOrder, translations } from './data';
import type { Language, PageId, Theme } from './data';
import './styles/App.css';

const isLanguage = (value: string | null): value is Language => value === 'fr' || value === 'en';
const isTheme = (value: string | null): value is Theme => value === 'dark' || value === 'light';

function getInitialLanguage(): Language {
  const storedLanguage = localStorage.getItem('portfolio-language');
  return isLanguage(storedLanguage) ? storedLanguage : 'fr';
}

function getInitialTheme(): Theme {
  const storedTheme = localStorage.getItem('portfolio-theme');

  if (isTheme(storedTheme)) {
    return storedTheme;
  }

  return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
}

function App() {
  const [currentPage, setCurrentPage] = useState(0);
  const [language, setLanguage] = useState<Language>(getInitialLanguage);
  const [theme, setTheme] = useState<Theme>(getInitialTheme);
  const containerRef = useRef<HTMLDivElement>(null);
  const scrollTimeoutRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const isScrollingRef = useRef(false);

  const copy = translations[language];

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.documentElement.lang = language;
    document.documentElement.style.colorScheme = theme;
    document.title = copy.meta.title;
    localStorage.setItem('portfolio-theme', theme);
    localStorage.setItem('portfolio-language', language);
  }, [copy.meta.title, language, theme]);

  useEffect(() => {
    return () => {
      if (scrollTimeoutRef.current) {
        clearTimeout(scrollTimeoutRef.current);
      }
    };
  }, []);

  const activePageCanScroll = useCallback(
    (direction: 'up' | 'down') => {
      const activePage = document.querySelector<HTMLElement>(`[data-page-id="${pageOrder[currentPage]}"]`);

      if (!activePage) {
        return false;
      }

      const threshold = 4;
      const canScrollDown = activePage.scrollTop + activePage.clientHeight < activePage.scrollHeight - threshold;
      const canScrollUp = activePage.scrollTop > threshold;

      return direction === 'down' ? canScrollDown : canScrollUp;
    },
    [currentPage],
  );

  const goToPage = useCallback(
    (pageIndex: number) => {
      if (isScrollingRef.current) {
        return;
      }

      const clampedIndex = Math.max(0, Math.min(pageIndex, pageOrder.length - 1));

      if (clampedIndex === currentPage) {
        return;
      }

      isScrollingRef.current = true;
      setCurrentPage(clampedIndex);

      if (scrollTimeoutRef.current) {
        clearTimeout(scrollTimeoutRef.current);
      }

      scrollTimeoutRef.current = setTimeout(() => {
        isScrollingRef.current = false;
      }, 760);
    },
    [currentPage],
  );

  useEffect(() => {
    const handleWheel = (event: WheelEvent) => {
      if (isScrollingRef.current) {
        event.preventDefault();
        return;
      }

      if (event.deltaY === 0) {
        return;
      }

      const direction = event.deltaY > 0 ? 'down' : 'up';

      if (activePageCanScroll(direction)) {
        return;
      }

      event.preventDefault();
      goToPage(currentPage + (direction === 'down' ? 1 : -1));
    };

    const container = containerRef.current;
    container?.addEventListener('wheel', handleWheel, { passive: false });

    return () => container?.removeEventListener('wheel', handleWheel);
  }, [activePageCanScroll, currentPage, goToPage]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const activeElement = document.activeElement;
      const isTyping = activeElement instanceof HTMLInputElement || activeElement instanceof HTMLTextAreaElement;

      if (isTyping) {
        return;
      }

      if (event.key === 'ArrowDown' || event.key === 'PageDown') {
        event.preventDefault();
        goToPage(currentPage + 1);
      }

      if (event.key === 'ArrowUp' || event.key === 'PageUp') {
        event.preventDefault();
        goToPage(currentPage - 1);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentPage, goToPage]);

  const handleNavClick = useCallback(
    (pageId: PageId) => {
      const pageIndex = pageOrder.indexOf(pageId);

      if (pageIndex !== -1) {
        goToPage(pageIndex);
      }
    },
    [goToPage],
  );

  const toggleLanguage = () => {
    setLanguage((currentLanguage) => (currentLanguage === 'fr' ? 'en' : 'fr'));
  };

  const toggleTheme = () => {
    setTheme((currentTheme) => (currentTheme === 'dark' ? 'light' : 'dark'));
  };

  const pages = useMemo(
    () => [
      { id: 'home' as const, element: <Home copy={copy.home} contact={contact} onNavigate={handleNavClick} /> },
      { id: 'projects' as const, element: <Projects copy={copy.projects} /> },
      { id: 'about' as const, element: <About copy={copy.about} /> },
      { id: 'contact' as const, element: <Contact copy={copy.contact} contact={contact} /> },
    ],
    [copy, handleNavClick],
  );

  return (
    <div className="app" ref={containerRef}>
      <Navigation
        currentPage={pageOrder[currentPage]}
        items={copy.navigation}
        labels={copy.controls}
        language={language}
        siteLabel={copy.meta.siteLabel}
        theme={theme}
        onNavigate={handleNavClick}
        onToggleLanguage={toggleLanguage}
        onToggleTheme={toggleTheme}
      />

      <main className="pages-container" style={{ transform: `translate3d(0, -${currentPage * 100}dvh, 0)` }}>
        {pages.map((page) => (
          <section key={page.id} className="page" data-page-id={page.id} aria-labelledby={`${page.id}-title`}>
            {page.element}
          </section>
        ))}
      </main>

      <div className="page-indicator">
        <div className="indicator-dots">
          {pageOrder.map((pageId, index) => (
            <button
              key={pageId}
              className={`indicator-dot ${index === currentPage ? 'active' : ''}`}
              onClick={() => goToPage(index)}
              aria-label={`${copy.controls.goToPage} ${index + 1}: ${copy.navigation[index].label}`}
              type="button"
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;
