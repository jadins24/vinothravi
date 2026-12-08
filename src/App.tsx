import { useEffect, useState } from 'react';
import { SITE_CONTENT } from './data/siteContent';
import { Language, PageId } from './types';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { AboutPage, DepartmentPage } from './pages/AboutDepartmentPages';
import { BudgetPage, WelfarePage } from './pages/BudgetWelfarePages';
import { KumbakonamPage } from './pages/CauveryKumbakonamPages';
import { ContactPage, NewsPage } from './pages/NewsContactPages';

const VALID_PAGES: PageId[] = [
  'home',
  'about',
  'department',
  'budget',
  'welfare',
  'kumbakonam',
  'news',
  'contact',
];

function getInitialPage(): PageId {
  if (typeof window === 'undefined') return 'home';
  const hash = window.location.hash.replace('#', '') as PageId;
  return VALID_PAGES.includes(hash) ? hash : 'home';
}

export default function App() {
  const [lang, setLang] = useState<Language>('en');
  const [currentPage, setCurrentPage] = useState<PageId>(getInitialPage);

  const copy = SITE_CONTENT[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
    const activeItem = copy.navItems.find((item) => item.id === currentPage);
    const pageTitle = activeItem
      ? activeItem.label
      : currentPage === 'contact'
        ? copy.contactBtn
        : copy.brandName;
    document.title =
      currentPage === 'home'
        ? `${copy.brandName} — ${copy.brandSubtitle}`
        : `${pageTitle} | ${copy.brandName}`;
  }, [lang, currentPage, copy]);

  useEffect(() => {
    const handleHashChange = () => {
      const next = window.location.hash.replace('#', '') as PageId;
      if (VALID_PAGES.includes(next)) {
        setCurrentPage(next);
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleNavigate = (page: PageId) => {
    setCurrentPage(page);
    if (window.location.hash !== `#${page}`) {
      window.history.pushState(null, '', `#${page}`);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#FAF7EE] text-[#1E1A16]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-[#F2B01E] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#12442A]"
      >
        {copy.skipToContent}
      </a>

      <Header
        lang={lang}
        onLanguageChange={setLang}
        currentPage={currentPage}
        onNavigate={handleNavigate}
        copy={copy}
      />

      <main id="main-content" className="flex-1">
        {currentPage === 'home' && (
          <HomePage copy={copy} onNavigate={handleNavigate} />
        )}
        {currentPage === 'about' && <AboutPage copy={copy} />}
        {currentPage === 'department' && <DepartmentPage copy={copy} />}
        {currentPage === 'budget' && <BudgetPage copy={copy} />}
        {currentPage === 'welfare' && (
          <WelfarePage copy={copy} onNavigate={handleNavigate} />
        )}
        {currentPage === 'kumbakonam' && <KumbakonamPage copy={copy} />}
        {currentPage === 'news' && <NewsPage copy={copy} />}
        {currentPage === 'contact' && <ContactPage copy={copy} />}
      </main>

      <Footer
        lang={lang}
        onLanguageChange={setLang}
        onNavigate={handleNavigate}
        copy={copy}
      />
    </div>
  );
}
