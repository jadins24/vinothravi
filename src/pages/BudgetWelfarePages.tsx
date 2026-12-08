import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  ArrowUpDown,
  Bean,
  Check,
  Cpu,
  Download,
  ExternalLink,
  FileText,
  Layers,
  Search,
  Sprout,
  Wheat,
} from 'lucide-react';
import { IMAGES, SiteCopy } from '../data/siteContent';
import { BudgetPriority, PageId } from '../types';
import { BracketText, FigureImage } from '../components/BracketText';
import { Reveal } from '../components/MotionPrimitives';
import { PageHeader, SourceReferenceRow } from '../components/SharedBlocks';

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

const TOTAL_BUDGET_CR = 58374.09;

export function BudgetPage({ copy }: { copy: SiteCopy }) {
  const b = copy.budget;
  const [searchQuery, setSearchQuery] = useState('');
  const [sortByAmount, setSortByAmount] = useState(false);

  const filteredDepartments = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = q
      ? b.departments.filter(
          (row) =>
            row.department.toLowerCase().includes(q) ||
            String(row.no).includes(q),
        )
      : [...b.departments];

    if (sortByAmount) {
      list.sort((a, z) => z.amount - a.amount);
    } else {
      list.sort((a, z) => a.no - z.no);
    }
    return list;
  }, [b.departments, searchQuery, sortByAmount]);

  return (
    <div>
      <PageHeader title={b.pageTitle} subtitle={b.pageSubtitle} />

      {/* Section 1 (Rice Cream): Overview + Total/Capital/Revenue + Highlights */}
      <section className="bg-[#FAF7EE] py-16 sm:py-20">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
          <Reveal>
            <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-6">
                <h2 className="font-heading text-2xl font-bold text-[#12442A] sm:text-3xl">
                  {b.overviewHeading}
                </h2>
                <p className="mt-4 text-base leading-[1.78] text-[#1E1A16] sm:text-[17px]">
                  {b.overviewText}
                </p>
                <p className="mt-3 text-base leading-[1.78] text-[#1E1A16] sm:text-[17px]">
                  {b.overviewAlliedText}
                </p>
                <SourceReferenceRow
                  prefix={copy.sourcePlaceholderPrefix}
                  label={b.overviewSourceLabel}
                  note={b.overviewSourceNote}
                  href={b.officialPdfUrl}
                />
              </div>

              <div className="lg:col-span-6">
                <div className="mx-auto max-w-[500px]">
                  <FigureImage
                    src={IMAGES.budgetPresentation}
                    alt={b.imageAlt}
                    caption={b.imageCaption}
                    naturalAspect
                  />
                </div>
              </div>
            </div>

            {/* Total / Capital / Revenue Summary Band */}
            <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3">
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
                  <div
                    className="h-full rounded-full bg-[#F2B01E]"
                    style={{ width: '14.89%' }}
                  />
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
                  <div
                    className="h-full rounded-full bg-[#1F6B3A]"
                    style={{ width: '85.11%' }}
                  />
                </div>
                <p className="mt-1.5 text-xs tabular-nums text-[#5E5A52]">85.11%</p>
              </div>
            </div>

            {/* Publishing Clarification Note */}
            <p className="mt-5 rounded-xl border border-[#C6DABF] bg-[#E8F1E4]/65 px-5 py-3.5 text-xs leading-relaxed text-[#12442A] sm:text-sm">
              {b.publishingNote}
            </p>

            {/* 5 Important Highlight Allocations */}
            <div className="mt-12">
              <h3 className="font-heading text-xl font-bold text-[#12442A] sm:text-2xl">
                {b.highlightsHeading}
              </h3>
              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
                {b.highlightAllocations.map((item, idx) => (
                  <div
                    key={idx}
                    className="rounded-2xl border border-[#C6DABF] bg-white p-5 shadow-[0_4px_16px_-4px_rgba(18,68,42,0.07)] transition-all duration-200 hover:-translate-y-0.5"
                  >
                    <p className="text-xs font-medium leading-snug text-[#5E5A52]">
                      {item.label}
                    </p>
                    <p className="mt-2 font-heading text-lg font-bold tabular-nums text-[#1F6B3A]">
                      {item.amount}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Section 2 (Soft Sage): Department-wise Allocation Table & Capital/Revenue Table */}
      <section className="bg-[#E8F1E4] py-16 sm:py-20">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
          <Reveal>
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <h2 className="font-heading text-2xl font-bold text-[#12442A] sm:text-3xl">
                  {b.departmentTableHeading}
                </h2>
                <p className="mt-1.5 text-sm text-[#5E5A52]">
                  {b.departmentTableSub}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <div className="relative">
                  <Search
                    className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#5E5A52]"
                    aria-hidden="true"
                  />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={b.searchPlaceholder}
                    aria-label={b.searchPlaceholder}
                    className="min-h-[42px] rounded-full border border-[#C6DABF] bg-[#FAF7EE] pl-10 pr-4 text-sm text-[#1E1A16] placeholder-[#5E5A52]/75 focus:border-[#1F6B3A] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1F6B3A]"
                  />
                </div>

                <button
                  type="button"
                  onClick={() => setSortByAmount((prev) => !prev)}
                  className={`inline-flex min-h-[42px] items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold transition-colors duration-200 ${
                    sortByAmount
                      ? 'border-[#1F6B3A] bg-[#1F6B3A] text-white'
                      : 'border-[#C6DABF] bg-[#FAF7EE] text-[#12442A] hover:border-[#1F6B3A]'
                  }`}
                >
                  <ArrowUpDown className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{sortByAmount ? b.sortAmountLabel : b.sortDefaultLabel}</span>
                </button>
              </div>
            </div>

            <div className="mt-6 overflow-hidden rounded-2xl border border-[#C6DABF] bg-[#FAF7EE] shadow-[0_4px_18px_-4px_rgba(18,68,42,0.08)]">
              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-[#C6DABF] bg-[#12442A] text-white">
                      <th scope="col" className="w-16 px-4 py-3.5 font-semibold tabular-nums">
                        {b.colNo}
                      </th>
                      <th scope="col" className="px-4 py-3.5 font-semibold">
                        {b.colDept}
                      </th>
                      <th scope="col" className="w-48 px-4 py-3.5 text-right font-semibold">
                        {b.colAmount}
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#C6DABF]/60">
                    {filteredDepartments.length > 0 ? (
                      filteredDepartments.map((row) => {
                        const pct = Math.max(
                          2,
                          Math.min(100, (row.amount / TOTAL_BUDGET_CR) * 100),
                        );
                        return (
                          <tr
                            key={row.no}
                            className="transition-colors hover:bg-[#E8F1E4]/65"
                          >
                            <td className="px-4 py-3 font-medium tabular-nums text-[#5E5A52]">
                              {row.no}
                            </td>
                            <td className="px-4 py-3 font-medium text-[#1E1A16]">
                              <span>{row.department}</span>
                              <div className="mt-1.5 h-1.5 max-w-[220px] overflow-hidden rounded-full bg-[#E8F1E4]">
                                <div
                                  className="h-full rounded-full bg-[#1F6B3A]"
                                  style={{ width: `${pct.toFixed(1)}%` }}
                                />
                              </div>
                            </td>
                            <td className="px-4 py-3 text-right font-semibold tabular-nums text-[#12442A]">
                              {row.formattedAmount}
                            </td>
                          </tr>
                        );
                      })
                    ) : (
                      <tr>
                        <td
                          colSpan={3}
                          className="px-4 py-8 text-center text-sm text-[#5E5A52]"
                        >
                          {b.noMatchesLabel}
                        </td>
                      </tr>
                    )}
                  </tbody>
                  <tfoot>
                    <tr className="border-t-2 border-[#1F6B3A] bg-[#E8F1E4] font-bold text-[#12442A]">
                      <td className="px-4 py-3.5" />
                      <td className="px-4 py-3.5 font-heading">{b.totalRowLabel}</td>
                      <td className="px-4 py-3.5 text-right font-heading tabular-nums text-[#1F6B3A]">
                        {b.totalAmount}
                      </td>
                    </tr>
                  </tfoot>
                </table>
              </div>
            </div>

            {/* Capital & Revenue Expenditure Table */}
            <div className="mt-10 rounded-2xl border border-[#C6DABF] bg-[#FAF7EE] p-6 shadow-[0_4px_18px_-4px_rgba(18,68,42,0.08)] sm:p-7">
              <h3 className="font-heading text-xl font-bold text-[#12442A]">
                {b.capRevHeading}
              </h3>
              <div className="mt-4 overflow-x-auto">
                <table className="w-full border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-[#C6DABF] text-[#5E5A52]">
                      <th scope="col" className="py-2.5 pr-4 font-semibold">
                        {b.capRevParticularsCol}
                      </th>
                      <th scope="col" className="py-2.5 pl-4 text-right font-semibold">
                        {b.capRevAllocationCol}
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#C6DABF]/60">
                    {b.capRevRows.map((row, idx) => (
                      <tr
                        key={idx}
                        className={row.isTotal ? 'font-bold text-[#12442A]' : 'text-[#1E1A16]'}
                      >
                        <td className="py-3 pr-4">{row.label}</td>
                        <td
                          className={`py-3 pl-4 text-right tabular-nums ${
                            row.isTotal ? 'text-[#1F6B3A]' : ''
                          }`}
                        >
                          {row.amount}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Section 3 (Rice Cream): Priority Areas & Key Government Objectives */}
      <section className="bg-[#FAF7EE] py-16 sm:py-20">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
          <Reveal>
            <h2 className="font-heading text-2xl font-bold text-[#12442A] sm:text-3xl">
              {b.prioritiesHeading}
            </h2>

            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {b.priorities.map((item, idx) => (
                <div
                  key={idx}
                  className="rounded-2xl border border-[#C6DABF] bg-white p-6 shadow-[0_4px_18px_-4px_rgba(18,68,42,0.08)] transition-all duration-200 hover:-translate-y-1"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#E8F1E4]">
                    <PriorityIcon icon={item.icon} />
                  </div>
                  <h3 className="mt-4 font-heading text-lg font-semibold text-[#12442A]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#5E5A52] sm:text-base">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>

            {/* Key Government Objectives (9 items) + Motto */}
            <div className="mt-14 rounded-2xl border border-[#C6DABF] bg-[#E8F1E4]/55 p-7 sm:p-9">
              <h3 className="font-heading text-2xl font-bold text-[#12442A]">
                {b.objectivesHeading}
              </h3>
              <ul className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
                {b.objectives.map((obj, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#1F6B3A] text-white">
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                    <span className="text-sm leading-relaxed text-[#1E1A16] sm:text-base">
                      {obj}
                    </span>
                  </li>
                ))}
              </ul>
              <p className="mt-7 border-t border-[#1F6B3A]/20 pt-5 font-heading text-base font-bold text-[#1F6B3A] sm:text-lg">
                {b.motto}
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Section 4 (Soft Sage): Official Source, Key Figures Note & Downloads */}
      <section className="bg-[#E8F1E4] py-16 sm:py-20">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
          <Reveal>
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
              <div className="rounded-2xl border border-[#C6DABF] bg-[#FAF7EE] p-7">
                <h2 className="font-heading text-xl font-bold text-[#12442A] sm:text-2xl">
                  {b.figuresHeading}
                </h2>
                <p className="mt-3 text-base font-medium tabular-nums text-[#1E1A16]">
                  {b.figuresReport}
                </p>
                <p className="mt-3 text-sm leading-relaxed">
                  <BracketText text={b.figuresNote} />
                </p>
                <SourceReferenceRow
                  prefix={copy.sourcePlaceholderPrefix}
                  label={b.figuresSourceLabel}
                  note={copy.sourceConfirmNote}
                  href={b.officialPdfUrl}
                />
              </div>

              <div className="flex flex-col justify-between rounded-2xl border border-[#C6DABF] bg-[#FAF7EE] p-7">
                <div>
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#E8F1E4]">
                    <Download className="h-5 w-5 text-[#B47800]" strokeWidth={1.9} />
                  </div>
                  <h2 className="mt-4 font-heading text-xl font-bold text-[#12442A] sm:text-2xl">
                    {b.downloadsHeading}
                  </h2>
                  <p className="mt-3 text-sm font-medium text-[#12442A]">
                    {b.officialSourceDetail}
                  </p>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#5E5A52]">
                    {b.downloadsNote}
                  </p>
                </div>

                <div className="mt-6">
                  <a
                    href={b.officialPdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#1F6B3A] px-6 py-2.5 text-sm font-semibold text-white transition-colors duration-200 hover:bg-[#F2B01E] hover:text-[#12442A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F6B3A]"
                  >
                    <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{b.downloadButtonLabel}</span>
                    <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}

interface WelfarePageProps {
  copy: SiteCopy;
  onNavigate: (page: PageId) => void;
}

export function WelfarePage({ copy, onNavigate }: WelfarePageProps) {
  return (
    <div>
      <PageHeader title={copy.welfare.pageTitle} />

      {/* Crop Loan Waiver & Farm Sector White Paper (Rice Cream) */}
      <section className="bg-[#FAF7EE] py-16 sm:py-20">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
          <Reveal>
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
              <div className="rounded-2xl border border-[#C6DABF] bg-[#E8F1E4]/55 p-7">
                <h2 className="font-heading text-xl font-bold text-[#12442A] sm:text-2xl">
                  {copy.welfare.loanHeading}
                </h2>
                <p className="mt-3 text-base leading-[1.75] text-[#1E1A16]">
                  {copy.welfare.loanText}
                </p>
                <p className="mt-2.5 text-sm">
                  <BracketText text={copy.welfare.loanNote} />
                </p>
                <SourceReferenceRow
                  prefix={copy.sourcePlaceholderPrefix}
                  label={copy.welfare.loanSourceLabel}
                  note={copy.sourceConfirmNote}
                />
              </div>

              <div className="rounded-2xl border border-[#C6DABF] bg-[#E8F1E4]/55 p-7">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#FAF7EE]">
                  <FileText className="h-5 w-5 text-[#B47800]" strokeWidth={1.9} />
                </div>
                <h2 className="mt-4 font-heading text-xl font-bold text-[#12442A] sm:text-2xl">
                  {copy.welfare.whitePaperHeading}
                </h2>
                <p className="mt-3 text-base leading-[1.75] text-[#1E1A16]">
                  {copy.welfare.whitePaperText}
                </p>
                <p className="mt-2.5 text-sm">
                  <BracketText text={copy.welfare.whitePaperNote} />
                </p>
                <SourceReferenceRow
                  prefix={copy.sourcePlaceholderPrefix}
                  label={copy.welfare.whitePaperSourceLabel}
                  note={copy.sourceConfirmNote}
                />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* How farmers can get help (Soft Sage) */}
      <section className="bg-[#E8F1E4] py-16 sm:py-20">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
          <Reveal>
            <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-7">
                <h2 className="font-heading text-2xl font-bold text-[#12442A] sm:text-3xl">
                  {copy.welfare.helpHeading}
                </h2>

                <ol className="mt-6 space-y-4">
                  {copy.welfare.helpSteps.map((step, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-4 rounded-2xl border border-[#C6DABF] bg-[#FAF7EE] p-5"
                    >
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#1F6B3A] text-xs font-bold tabular-nums text-white">
                        0{idx + 1}
                      </span>
                      <p className="pt-0.5 text-base leading-relaxed text-[#1E1A16]">
                        <BracketText text={step} />
                      </p>
                    </li>
                  ))}
                </ol>

                <div className="mt-7">
                  <button
                    type="button"
                    onClick={() => onNavigate('contact')}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#1F6B3A] px-6 py-2.5 text-sm font-semibold text-white transition-colors duration-200 hover:bg-[#F2B01E] hover:text-[#12442A]"
                  >
                    <span>{copy.contactBtn}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>

              <div className="lg:col-span-5">
                <FigureImage
                  src={IMAGES.farmersHarvest}
                  alt={copy.welfare.imageAlt}
                  caption={copy.welfare.imageCaption}
                  swapLabel={copy.photoSwapLabel}
                  aspectClass="aspect-[4/3]"
                />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* FAQ Note (Rice Cream) */}
      <section className="bg-[#FAF7EE] py-16 sm:py-20">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
          <Reveal>
            <div className="rounded-2xl border border-[#C6DABF] bg-[#E8F1E4]/45 p-7">
              <h2 className="font-heading text-xl font-bold text-[#12442A] sm:text-2xl">
                {copy.welfare.faqHeading}
              </h2>
              <p className="mt-3 text-sm leading-relaxed">
                <BracketText text={copy.welfare.faqNote} />
              </p>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
