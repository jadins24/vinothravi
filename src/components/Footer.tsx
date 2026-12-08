import React from 'react';
import { Language, PageId } from '../types';
import { SiteCopy } from '../data/siteContent';
import { BracketText } from './BracketText';
import { BrandEmblem } from './BrandEmblem';

interface FooterProps {
  lang: Language;
  onLanguageChange: (lang: Language) => void;
  onNavigate: (page: PageId) => void;
  copy: SiteCopy;
}

export function Footer({
  lang,
  onLanguageChange,
  onNavigate,
  copy,
}: FooterProps) {
  return (
    <footer className="border-t-4 border-[#9B1B30] bg-[#12442A] text-[#FAF7EE]">
      <div className="mx-auto max-w-[1200px] px-4 py-14 sm:px-6">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Left Statement */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-3.5">
              <BrandEmblem size="md" variant="footer" />
              <div>
                <p className="font-heading text-xl font-bold text-white">
                  {copy.brandName}
                </p>
                <p className="text-xs text-[#E8F1E4]/85">{copy.brandSubtitle}</p>
              </div>
            </div>

            <p className="mt-5 text-sm leading-relaxed text-[#FAF7EE]/90">
              {copy.footer.statement}
            </p>
            <p className="mt-3 text-xs leading-relaxed">
              <BracketText text={copy.footer.verificationNote} variant="dark" />
            </p>
          </div>

          {/* Center: All 9 Pages */}
          <div className="md:col-span-4">
            <h2 className="font-heading text-sm font-semibold tracking-wide text-[#F2B01E]">
              {copy.footer.pagesHeading}
            </h2>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm">
              {copy.navItems.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(item.id);
                    }}
                    className="text-[#F2B01E] transition-colors duration-200 hover:text-white hover:underline"
                  >
                    {item.shortLabel}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('contact');
                  }}
                  className="text-[#F2B01E] transition-colors duration-200 hover:text-white hover:underline"
                >
                  {copy.contactBtn}
                </a>
              </li>
            </ul>
          </div>

          {/* Right: Language & Quick Contact */}
          <div className="md:col-span-3">
            <h2 className="font-heading text-sm font-semibold tracking-wide text-[#F2B01E]">
              {copy.footer.quickConnectHeading}
            </h2>
            <div className="mt-4 space-y-4">
              <div>
                <p className="text-xs text-[#E8F1E4]/75">{copy.footer.languageLabel}</p>
                <div className="mt-2 inline-flex items-center rounded-full border border-[#F2B01E]/40 bg-[#1F6B3A]/50 p-0.5">
                  <button
                    type="button"
                    onClick={() => onLanguageChange('ta')}
                    className={`min-h-[34px] rounded-full px-3.5 text-xs font-semibold transition-colors duration-200 ${
                      lang === 'ta'
                        ? 'bg-[#F2B01E] text-[#12442A]'
                        : 'text-[#FAF7EE] hover:text-[#F2B01E]'
                    }`}
                  >
                    தமிழ்
                  </button>
                  <button
                    type="button"
                    onClick={() => onLanguageChange('en')}
                    className={`min-h-[34px] rounded-full px-3.5 text-xs font-semibold transition-colors duration-200 ${
                      lang === 'en'
                        ? 'bg-[#F2B01E] text-[#12442A]'
                        : 'text-[#FAF7EE] hover:text-[#F2B01E]'
                    }`}
                  >
                    EN
                  </button>
                </div>
              </div>

              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="inline-flex min-h-[44px] items-center justify-center rounded-full bg-[#F2B01E] px-5 text-sm font-semibold text-[#12442A] transition-colors duration-200 hover:bg-white"
              >
                {copy.contactBtn}
              </button>
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-[#FAF7EE]/15 pt-6 text-xs text-[#E8F1E4]/75">
          {copy.footer.statement}
        </div>
      </div>
    </footer>
  );
}
