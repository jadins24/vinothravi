import React from 'react';
import {
  ArrowRight,
  Bean,
  Calendar,
  Cpu,
  Download,
  ExternalLink,
  FileSpreadsheet,
  HandCoins,
  Landmark,
  Layers,
  Sprout,
  Wheat,
} from 'lucide-react';
import { IMAGES, SiteCopy } from '../data/siteContent';
import { BudgetPriority, HighlightCard, PageId } from '../types';
import { BracketText, FigureImage } from '../components/BracketText';
import { Reveal } from '../components/MotionPrimitives';

interface HomePageProps {
  copy: SiteCopy;
  onNavigate: (page: PageId) => void;
}

function HighlightIcon({ icon }: { icon: HighlightCard['icon'] }) {
  const cls = 'h-5 w-5 text-[#B47800]';
  switch (icon) {
    case 'budget':
      return <FileSpreadsheet className={cls} strokeWidth={1.9} />;
    case 'waiver':
      return <HandCoins className={cls} strokeWidth={1.9} />;
    case 'kumbakonam':
      return <Landmark className={cls} strokeWidth={1.9} />;
  }
}

function PriorityIcon({ icon }: { icon: BudgetPriority['icon'] }) {
  const cls = 'h-5 w-5 text-[#B47800]';
  switch (icon) {
    case 'soil':
      return <Layers className={cls} strokeWidth={1.9} />;
    case 'ai':
      return <Cpu className={cls} strokeWidth={1.9} />;
    case 'millet':
      return <Wheat className={cls} strokeWidth={1.9} />;
    case 'pulses':
      return <Bean className={cls} strokeWidth={1.9} />;
    case 'seed':
      return <Sprout className={cls} strokeWidth={1.9} />;
  }
}

function highlightImageSrc(icon: HighlightCard['icon']): string {
  switch (icon) {
    case 'budget':
      return IMAGES.agriSeedsSoil;
    case 'waiver':
      return IMAGES.farmersHarvest;
    case 'kumbakonam':
      return IMAGES.kumbakonamSkyline;
  }
}

export function HomePage({ copy, onNavigate }: HomePageProps) {
  const b = copy.budget;

  return (
    <div>
      {/* Hero Section: Full-width paddy field with Deep Field overlay + Official Portrait */}
      <section className="relative isolate overflow-hidden bg-[#12442A]">
        <img
          src={IMAGES.heroPaddy}
          alt={copy.home.heroAlt}
          referrerPolicy="no-referrer"
          className="absolute inset-0 -z-20 h-full w-full object-cover"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-gradient-to-r from-[#12442A]/92 via-[#12442A]/80 to-[#12442A]/70"
        />

        <div className="mx-auto max-w-[1200px] px-4 py-14 sm:px-6 sm:py-20 lg:py-24">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7">
              <p className="text-sm font-medium tracking-wide text-[#F2B01E] sm:text-base">
                {copy.home.constituencyParty}
              </p>
              <h1 className="mt-3 font-heading text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-[54px]">
                {copy.home.name}
              </h1>
              <p className="mt-3 text-lg font-medium leading-relaxed text-[#E8F1E4] sm:text-xl">
                {copy.home.role}
              </p>
              <p className="mt-5 font-heading text-xl font-semibold text-[#F2B01E] sm:text-2xl">
                {copy.home.tagline}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="inline-flex min-h-[44px] items-center justify-center rounded-full bg-[#F2B01E] px-6 py-2.5 text-sm font-semibold text-[#12442A] transition-colors duration-200 hover:bg-white"
                >
                  {copy.home.ctaMeet}
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('welfare')}
                  className="inline-flex min-h-[44px] items-center justify-center rounded-full border border-white/80 bg-transparent px-6 py-2.5 text-sm font-semibold text-white transition-colors duration-200 hover:bg-white hover:text-[#12442A]"
                >
                  {copy.home.ctaSchemes}
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="inline-flex min-h-[44px] items-center justify-center rounded-full border border-white/80 bg-transparent px-6 py-2.5 text-sm font-semibold text-white transition-colors duration-200 hover:bg-white hover:text-[#12442A]"
                >
                  {copy.home.ctaContact}
                </button>
              </div>
            </div>

            <div className="lg:col-span-5">
              <figure className="mx-auto max-w-[420px] rounded-2xl border border-[#F2B01E]/35 bg-[#FAF7EE]/10 p-2.5 shadow-2xl backdrop-blur-xs">
                <div className="overflow-hidden rounded-xl bg-white">
                  <img
                    src={IMAGES.ministerGreeting}
                    alt={copy.home.introImageAlt}
                    referrerPolicy="no-referrer"
                    className="block h-auto w-full"
                  />
                </div>
                <figcaption className="px-2 pt-2.5 pb-1 text-center text-xs font-medium leading-relaxed text-[#E8F1E4]">
                  {copy.home.introImageCaption}
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      {/* Section 1 (Rice Cream): Intro + Office Workspace Visual */}
      <section className="bg-[#FAF7EE] py-16 sm:py-20">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
          <Reveal>
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-6">
                <div className="h-1 w-12 rounded-full bg-[#9B1B30]" aria-hidden="true" />
                <h2 className="mt-4 font-heading text-2xl font-bold text-[#12442A] sm:text-3xl">
                  {copy.home.introHeading}
                </h2>
                <p className="mt-4 text-base leading-[1.75] text-[#1E1A16] sm:text-[17px]">
                  {copy.home.introBody}
                </p>
                <div className="mt-7">
                  <button
                    type="button"
                    onClick={() => onNavigate('department')}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#1F6B3A] px-6 py-2.5 text-sm font-semibold text-white transition-colors duration-200 hover:bg-[#F2B01E] hover:text-[#12442A]"
                  >
                    <span>{copy.about.heading} · {copy.department.pageTitle}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>

              <div className="lg:col-span-6">
                <FigureImage
                  src={IMAGES.ministerAssembly}
                  alt={copy.home.communityImageAlt}
                  caption={copy.home.communityImageCaption}
                  naturalAspect
                />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Section 2 (Soft Sage): 3 Priority Cards with Visuals */}
      <section className="bg-[#E8F1E4] py-16 sm:py-20">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
          <Reveal>
            <div className="max-w-2xl">
              <h2 className="font-heading text-2xl font-bold text-[#12442A] sm:text-3xl">
                {copy.home.highlightsHeading}
              </h2>
              <p className="mt-2 text-base text-[#5E5A52]">
                {copy.home.highlightsSub}
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
              {copy.home.highlights.map((card) => (
                <button
                  key={card.id}
                  type="button"
                  onClick={() => onNavigate(card.id)}
                  className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-[#C6DABF] bg-[#FAF7EE] text-left shadow-[0_4px_18px_-4px_rgba(18,68,42,0.08)] transition-all duration-200 hover:-translate-y-1 hover:border-[#1F6B3A]/40 hover:shadow-[0_10px_24px_-6px_rgba(18,68,42,0.12)]"
                >
                  <div>
                    <div className="aspect-[16/10] w-full overflow-hidden bg-[#E8F1E4]">
                      <img
                        src={highlightImageSrc(card.icon)}
                        alt={card.imageAlt}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    </div>
                    <div className="px-6 pt-5">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#E8F1E4]">
                        <HighlightIcon icon={card.icon} />
                      </div>
                      <h3 className="mt-3.5 font-heading text-lg font-semibold text-[#12442A]">
                        {card.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#5E5A52]">
                        {card.description}
                      </p>
                    </div>
                  </div>

                  <span className="mt-5 inline-flex items-center gap-1.5 px-6 pb-6 text-sm font-semibold text-[#1F6B3A] group-hover:text-[#12442A]">
                    <span>{copy.home.exploreLabel}</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </span>
                </button>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Section 3 (Rice Cream): Agriculture Budget 2026-27 Snapshot + 5 Mission Priorities */}
      <section className="bg-[#FAF7EE] py-16 sm:py-20">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
          <Reveal>
            <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
              <div className="max-w-2xl">
                <div className="h-1 w-12 rounded-full bg-[#F2B01E]" aria-hidden="true" />
                <h2 className="mt-4 font-heading text-2xl font-bold text-[#12442A] sm:text-3xl">
                  {copy.home.budgetSnapshotHeading}
                </h2>
                <p className="mt-2 text-base text-[#5E5A52]">
                  {copy.home.budgetSnapshotSub}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate('budget')}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#1F6B3A] px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-200 hover:bg-[#F2B01E] hover:text-[#12442A]"
                >
                  <span>{copy.home.budgetExploreBtn}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <a
                  href={b.officialPdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#C6DABF] bg-white px-5 py-2.5 text-sm font-semibold text-[#12442A] transition-colors duration-200 hover:border-[#1F6B3A] hover:bg-[#E8F1E4]"
                >
                  <Download className="h-4 w-4 text-[#1F6B3A]" aria-hidden="true" />
                  <span>{b.downloadButtonLabel}</span>
                </a>
              </div>
            </div>

            {/* Headline Totals: Total / Capital / Revenue */}
            <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
              <div className="rounded-2xl border border-[#12442A] bg-[#12442A] p-6 text-white shadow-[0_6px_22px_-6px_rgba(18,68,42,0.22)]">
                <p className="text-xs font-semibold tracking-wide text-[#F2B01E]">
                  {b.totalLabel}
                </p>
                <p className="mt-2 font-heading text-3xl font-bold tabular-nums text-white sm:text-4xl">
                  {b.totalAmount}
                </p>
                <p className="mt-2 text-xs text-[#E8F1E4]/85">RBE 2026–2027</p>
              </div>

              <div className="rounded-2xl border border-[#C6DABF] bg-white p-6 shadow-[0_4px_18px_-4px_rgba(18,68,42,0.08)]">
                <p className="text-xs font-semibold text-[#5E5A52]">
                  {b.capitalLabel}
                </p>
                <p className="mt-2 font-heading text-2xl font-bold tabular-nums text-[#1F6B3A] sm:text-3xl">
                  {b.capitalAmount}
                </p>
                <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-[#E8F1E4]">
                  <div className="h-full rounded-full bg-[#F2B01E]" style={{ width: '14.89%' }} />
                </div>
                <p className="mt-1.5 text-xs tabular-nums text-[#5E5A52]">14.89%</p>
              </div>

              <div className="rounded-2xl border border-[#C6DABF] bg-white p-6 shadow-[0_4px_18px_-4px_rgba(18,68,42,0.08)]">
                <p className="text-xs font-semibold text-[#5E5A52]">
                  {b.revenueLabel}
                </p>
                <p className="mt-2 font-heading text-2xl font-bold tabular-nums text-[#12442A] sm:text-3xl">
                  {b.revenueAmount}
                </p>
                <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-[#E8F1E4]">
                  <div className="h-full rounded-full bg-[#1F6B3A]" style={{ width: '85.11%' }} />
                </div>
                <p className="mt-1.5 text-xs tabular-nums text-[#5E5A52]">85.11%</p>
              </div>
            </div>

            {/* 5 Important Highlight Allocations */}
            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {b.highlightAllocations.map((item, idx) => (
                <div
                  key={idx}
                  className="rounded-2xl border border-[#C6DABF] bg-white p-4 shadow-[0_4px_14px_-4px_rgba(18,68,42,0.06)]"
                >
                  <p className="text-xs font-medium leading-snug text-[#5E5A52]">
                    {item.label}
                  </p>
                  <p className="mt-1.5 font-heading text-lg font-bold tabular-nums text-[#1F6B3A]">
                    {item.amount}
                  </p>
                </div>
              ))}
            </div>

            {/* 5 Core Mission Priorities Strip */}
            <div className="mt-12">
              <h3 className="font-heading text-xl font-bold text-[#12442A]">
                {copy.home.prioritiesStripHeading}
              </h3>
              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
                {b.priorities.map((item, idx) => (
                  <div
                    key={idx}
                    className="rounded-2xl border border-[#C6DABF] bg-white p-5 shadow-[0_4px_14px_-4px_rgba(18,68,42,0.06)] transition-all duration-200 hover:-translate-y-0.5"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#E8F1E4]">
                      <PriorityIcon icon={item.icon} />
                    </div>
                    <h4 className="mt-3.5 font-heading text-sm font-semibold leading-snug text-[#12442A]">
                      {item.title}
                    </h4>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#5E5A52]">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Section 4 (Soft Sage): How Farmers Can Get Support */}
      <section className="bg-[#E8F1E4] py-16 sm:py-20">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
          <Reveal>
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div className="max-w-2xl">
                <h2 className="font-heading text-2xl font-bold text-[#12442A] sm:text-3xl">
                  {copy.home.supportHeading}
                </h2>
                <p className="mt-2 text-base text-[#5E5A52]">
                  {copy.home.supportSub}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate('welfare')}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#1F6B3A] px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-200 hover:bg-[#F2B01E] hover:text-[#12442A]"
                >
                  <span>{copy.home.supportWelfareBtn}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <a
                  href="https://tnagrisnet.tn.gov.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-[#C6DABF] bg-[#FAF7EE] px-5 py-2.5 text-sm font-semibold text-[#12442A] transition-colors duration-200 hover:border-[#1F6B3A] hover:bg-white"
                >
                  <span>{copy.home.supportPortalLabel}</span>
                  <ExternalLink className="h-3.5 w-3.5 text-[#1F6B3A]" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {copy.welfare.helpSteps.map((step, idx) => (
                <div
                  key={idx}
                  className="rounded-2xl border border-[#C6DABF] bg-[#FAF7EE] p-6 shadow-[0_4px_16px_-4px_rgba(18,68,42,0.07)]"
                >
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#1F6B3A] font-heading text-sm font-bold text-white tabular-nums">
                    {idx + 1}
                  </span>
                  <p className="mt-4 text-sm leading-relaxed text-[#1E1A16] sm:text-base">
                    <BracketText text={step} />
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Section 5 (Rice Cream): Latest Announcements */}
      <section className="bg-[#FAF7EE] py-16 sm:py-20">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
          <Reveal>
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div className="max-w-2xl">
                <div className="h-1 w-12 rounded-full bg-[#9B1B30]" aria-hidden="true" />
                <h2 className="mt-4 font-heading text-2xl font-bold text-[#12442A] sm:text-3xl">
                  {copy.home.newsHeading}
                </h2>
                <p className="mt-2 text-base text-[#5E5A52]">
                  {copy.home.newsSub}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('news')}
                className="inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-full border border-[#C6DABF] bg-white px-5 py-2.5 text-sm font-semibold text-[#12442A] transition-colors duration-200 hover:border-[#1F6B3A] hover:bg-[#E8F1E4]"
              >
                <span>{copy.home.newsViewAllBtn}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
              {copy.news.items.map((item) => (
                <article
                  key={item.id}
                  className="flex flex-col justify-between rounded-2xl border border-[#C6DABF] bg-white p-6 shadow-[0_4px_18px_-4px_rgba(18,68,42,0.07)] transition-all duration-200 hover:-translate-y-0.5"
                >
                  <div>
                    <div className="flex items-center gap-2 text-xs font-semibold text-[#1F6B3A]">
                      <Calendar className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <time className="tabular-nums">{item.date}</time>
                    </div>
                    <h3 className="mt-3 font-heading text-lg font-bold leading-snug text-[#12442A]">
                      {item.headline}
                    </h3>
                    <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-[#5E5A52]">
                      {item.summary}
                    </p>
                  </div>

                  <div className="mt-5 border-t border-[#1F6B3A]/10 pt-4">
                    {item.sourceUrl ? (
                      <a
                        href={item.sourceUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[36px] items-center gap-1.5 text-xs font-semibold text-[#1F6B3A] underline decoration-[#1F6B3A]/35 underline-offset-2 hover:text-[#12442A]"
                      >
                        <span>{item.sourceLabel}</span>
                        <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={() => onNavigate('news')}
                        className="inline-flex min-h-[36px] items-center gap-1.5 text-xs font-semibold text-[#1F6B3A] hover:text-[#12442A]"
                      >
                        <span>{copy.home.exploreLabel}</span>
                        <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      </button>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Section 6 (Soft Sage): Call to Action */}
      <section className="bg-[#E8F1E4] py-16 sm:py-20">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
          <Reveal>
            <div className="flex flex-col items-start justify-between gap-6 rounded-2xl border border-[#C6DABF] bg-[#FAF7EE] p-8 shadow-[0_4px_18px_-4px_rgba(18,68,42,0.07)] sm:p-10 md:flex-row md:items-center">
              <div className="max-w-2xl">
                <h2 className="font-heading text-2xl font-bold text-[#12442A] sm:text-[28px]">
                  {copy.home.ctaBannerHeading}
                </h2>
                <p className="mt-2 text-base text-[#5E5A52]">
                  {copy.home.ctaBannerSub}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-full bg-[#1F6B3A] px-7 py-3 text-sm font-semibold text-white transition-colors duration-200 hover:bg-[#F2B01E] hover:text-[#12442A]"
              >
                <span>{copy.home.ctaBannerButton}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
