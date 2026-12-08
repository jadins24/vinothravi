import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { Language, PageId } from '../types';
import { SiteCopy } from '../data/siteContent';

interface HeaderProps {
  lang: Language;
  onLanguageChange: (lang: Language) => void;
  currentPage: PageId;
  onNavigate: (page: PageId) => void;
  copy: SiteCopy;
}

export function Header({
  lang,
  onLanguageChange,
  currentPage,
  onNavigate,
  copy,
}: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
  }, [currentPage]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleNavClick = (page: PageId) => {
    onNavigate(page);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#1F6B3A]/15 bg-[#FAF7EE]/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-4 px-4 py-3 sm:px-6">
        {/* Left: Minister Name */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('home');
          }}
          className="inline-flex shrink-0 items-center whitespace-nowrap rounded-lg py-1 font-heading text-xl font-bold tracking-tight text-[#12442A] transition-colors duration-200 hover:text-[#1F6B3A]"
        >
          {copy.brandName}
        </a>

        {/* Center: Desktop Navigation */}
        <nav
          aria-label={lang === 'ta' ? 'முதன்மை வழிசெலுத்தல்' : 'Primary navigation'}
          className="hidden xl:flex items-center gap-5 text-[13.5px] font-medium text-[#1E1A16]"
        >
          {copy.navItems.map((item) => {
            const isActive = currentPage === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.id);
                }}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-2 whitespace-nowrap shrink-0 transition-colors duration-200 ${
                  isActive
                    ? 'font-semibold text-[#1F6B3A]'
                    : 'text-[#5E5A52] hover:text-[#12442A]'
                }`}
              >
                {item.shortLabel}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 bottom-0 h-0.5 rounded-full transition-transform duration-200 ${
                    isActive
                      ? 'scale-x-100 bg-[#9B1B30]'
                      : 'scale-x-0 bg-[#1F6B3A]/40'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Right: Language Toggle + Contact Button + Mobile Menu Button */}
        <div className="flex shrink-0 items-center gap-2.5">
          <div
            role="group"
            aria-label={lang === 'ta' ? 'மொழி தேர்வு' : 'Language selector'}
            className="inline-flex items-center rounded-full border border-[#1F6B3A]/20 bg-[#E8F1E4] p-0.5"
          >
            <button
              type="button"
              onClick={() => onLanguageChange('ta')}
              aria-pressed={lang === 'ta'}
              className={`min-h-[34px] rounded-full px-3 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-200 ${
                lang === 'ta'
                  ? 'bg-[#1F6B3A] text-white'
                  : 'text-[#12442A] hover:text-[#1F6B3A]'
              }`}
            >
              தமிழ்
            </button>
            <button
              type="button"
              onClick={() => onLanguageChange('en')}
              aria-pressed={lang === 'en'}
              className={`min-h-[34px] rounded-full px-3 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-200 ${
                lang === 'en'
                  ? 'bg-[#1F6B3A] text-white'
                  : 'text-[#12442A] hover:text-[#1F6B3A]'
              }`}
            >
              EN
            </button>
          </div>

          <button
            type="button"
            onClick={() => handleNavClick('contact')}
            className={`hidden sm:inline-flex min-h-[40px] items-center justify-center rounded-full px-5 text-sm font-semibold whitespace-nowrap shrink-0 transition-colors duration-200 ${
              currentPage === 'contact'
                ? 'bg-[#F2B01E] text-[#12442A]'
                : 'bg-[#1F6B3A] text-white hover:bg-[#F2B01E] hover:text-[#12442A]'
            }`}
          >
            {copy.contactBtn}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? copy.menuCloseLabel : copy.menuOpenLabel}
            className="inline-flex xl:hidden min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-[#1F6B3A]/20 bg-[#E8F1E4]/70 text-[#12442A] transition-colors duration-200 hover:bg-[#E8F1E4]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile / Tablet Navigation Drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="xl:hidden border-t border-[#1F6B3A]/15 bg-[#FAF7EE] px-4 py-4 sm:px-6"
        >
          <nav
            aria-label={lang === 'ta' ? 'மொபைல் வழிசெலுத்தல்' : 'Mobile navigation'}
            className="mx-auto grid max-w-[1200px] grid-cols-1 gap-1 sm:grid-cols-2"
          >
            {copy.navItems.map((item) => {
              const isActive = currentPage === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.id);
                  }}
                  aria-current={isActive ? 'page' : undefined}
                  className={`flex min-h-[44px] items-center rounded-xl px-4 py-2.5 text-sm font-medium transition-colors duration-200 ${
                    isActive
                      ? 'bg-[#E8F1E4] font-semibold text-[#12442A]'
                      : 'text-[#1E1A16] hover:bg-[#E8F1E4]/60'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('contact');
              }}
              aria-current={currentPage === 'contact' ? 'page' : undefined}
              className="mt-2 flex min-h-[44px] items-center justify-center rounded-full bg-[#1F6B3A] px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-200 hover:bg-[#F2B01E] hover:text-[#12442A] sm:col-span-2"
            >
              {copy.contactBtn}
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
