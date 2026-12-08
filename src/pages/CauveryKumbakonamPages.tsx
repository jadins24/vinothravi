import React, { useState } from 'react';
import {
  AlertCircle,
  Building2,
  Bus,
  Check,
  CheckCircle2,
  Copy,
  Droplets,
  Landmark,
  Lock,
  Mail,
  MapPin,
  Phone,
  Route,
  Send,
  Tractor,
} from 'lucide-react';
import { IMAGES, SiteCopy } from '../data/siteContent';
import { FigureImage } from '../components/BracketText';
import { Reveal } from '../components/MotionPrimitives';
import { PageHeader } from '../components/SharedBlocks';

type LocalWorkIconKey = 'canal' | 'agri' | 'road' | 'bus' | 'temple' | 'civic';

function LocalWorkIcon({ icon }: { icon: LocalWorkIconKey }) {
  const cls = 'h-5 w-5 text-[#B47800]';
  switch (icon) {
    case 'canal':
      return <Droplets className={cls} strokeWidth={1.9} />;
    case 'agri':
      return <Tractor className={cls} strokeWidth={1.9} />;
    case 'road':
      return <Route className={cls} strokeWidth={1.9} />;
    case 'bus':
      return <Bus className={cls} strokeWidth={1.9} />;
    case 'temple':
      return <Landmark className={cls} strokeWidth={1.9} />;
    case 'civic':
      return <Building2 className={cls} strokeWidth={1.9} />;
  }
}

interface CitizenFormErrors {
  name?: string;
  phone?: string;
  ward?: string;
  details?: string;
}

const MAX_DETAILS_LENGTH = 1000;

export function KumbakonamPage({ copy }: { copy: SiteCopy }) {
  const k = copy.kumbakonam;
  const f = k.formFields;
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [ward, setWard] = useState('');
  const [categoryIndex, setCategoryIndex] = useState(0);
  const [details, setDetails] = useState('');
  const [errors, setErrors] = useState<CitizenFormErrors>({});
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const selectedCategory = f.categories[categoryIndex] ?? f.categories[0];
  const selectedCategoryHint = f.categoryHints[categoryIndex] ?? f.categoryHints[0];

  const validateField = (field: keyof CitizenFormErrors, value: string): string | undefined => {
    const trimmed = value.trim();
    if (field === 'name') {
      return trimmed ? undefined : f.errors.nameRequired;
    }
    if (field === 'phone') {
      const digits = value.replace(/\D/g, '');
      return digits.length === 10 ? undefined : f.errors.phoneInvalid;
    }
    if (field === 'ward') {
      return trimmed ? undefined : f.errors.wardRequired;
    }
    if (field === 'details') {
      if (!trimmed) return f.errors.detailsRequired;
      if (trimmed.length < 15) return f.errors.detailsTooShort;
      return undefined;
    }
    return undefined;
  };

  const handlePhoneChange = (raw: string) => {
    const digitsOnly = raw.replace(/\D/g, '').slice(0, 10);
    setPhone(digitsOnly);
    if (errors.phone) {
      setErrors((prev) => ({ ...prev, phone: validateField('phone', digitsOnly) }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: CitizenFormErrors = {
      name: validateField('name', name),
      phone: validateField('phone', phone),
      ward: validateField('ward', ward),
      details: validateField('details', details),
    };

    const filteredErrors = Object.fromEntries(
      Object.entries(nextErrors).filter(([, v]) => Boolean(v)),
    ) as CitizenFormErrors;

    setErrors(filteredErrors);
    if (Object.keys(filteredErrors).length > 0) return;

    const refCode = `KMB-${String(Date.now()).slice(-6)}`;
    setSubmittedRef(refCode);
    setCopied(false);
  };

  const handleReset = () => {
    setName('');
    setPhone('');
    setWard('');
    setCategoryIndex(0);
    setDetails('');
    setErrors({});
    setSubmittedRef(null);
    setCopied(false);
  };

  const handleCopyRef = async () => {
    if (!submittedRef) return;
    try {
      await navigator.clipboard.writeText(submittedRef);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const mailtoHref = submittedRef
    ? `mailto:mlakumbakonam@tn.gov.in?subject=${encodeURIComponent(
        `[${submittedRef}] ${selectedCategory} - ${ward.trim()}`,
      )}&body=${encodeURIComponent(
        `${f.name}: ${name.trim()}\n${f.phone}: +91 ${phone}\n${f.ward}: ${ward.trim()}\n${f.category}: ${selectedCategory}\n\n${details.trim()}`,
      )}`
    : undefined;

  const inputBase =
    'mt-1.5 w-full rounded-xl border bg-[#E8F1E4]/55 px-4 py-3 text-sm text-[#1E1A16] placeholder-[#5E5A52]/70 transition-all duration-150 focus:bg-white focus:outline-none focus:ring-2';

  return (
    <div>
      <PageHeader title={k.pageTitle} />

      {/* Section 1 (Rice Cream): About Constituency + Skyline + Key Facts */}
      <section className="bg-[#FAF7EE] py-16 sm:py-20">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
          <Reveal>
            <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-6">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#E8F1E4]">
                  <MapPin className="h-5 w-5 text-[#B47800]" strokeWidth={1.9} />
                </div>
                <h2 className="mt-5 font-heading text-2xl font-bold text-[#12442A] sm:text-3xl">
                  {k.aboutHeading}
                </h2>
                <div className="mt-4 space-y-4">
                  {k.aboutParagraphs.map((para, idx) => (
                    <p
                      key={idx}
                      className="text-base leading-[1.78] text-[#1E1A16] sm:text-[17px]"
                    >
                      {para}
                    </p>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-6">
                <FigureImage
                  src={IMAGES.kumbakonamSkyline}
                  alt={k.imageAlt}
                  caption={k.imageCaption}
                  swapLabel={copy.photoSwapLabel}
                  aspectClass="aspect-[16/9]"
                />
              </div>
            </div>

            {/* Key Facts Grid */}
            <div className="mt-12">
              <h3 className="font-heading text-xl font-bold text-[#12442A]">
                {k.keyFactsHeading}
              </h3>
              <dl className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
                {k.keyFacts.map((fact, idx) => (
                  <div
                    key={idx}
                    className="rounded-2xl border border-[#C6DABF] bg-white p-5 shadow-[0_4px_14px_-4px_rgba(18,68,42,0.06)]"
                  >
                    <dt className="text-xs font-semibold text-[#5E5A52]">
                      {fact.label}
                    </dt>
                    <dd className="mt-1.5 font-heading text-base font-bold tabular-nums text-[#12442A]">
                      {fact.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Section 2 (Soft Sage): MLA Office & Local Work */}
      <section className="bg-[#E8F1E4] py-16 sm:py-20">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
          <Reveal>
            {/* MLA Office Card */}
            <div className="rounded-2xl border border-[#C6DABF] bg-[#FAF7EE] p-7 shadow-[0_4px_18px_-4px_rgba(18,68,42,0.08)] sm:p-8">
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-6">
                  <h2 className="font-heading text-2xl font-bold text-[#12442A]">
                    {k.officeHeading}
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#5E5A52] sm:text-base">
                    {k.officeIntro}
                  </p>
                  <p className="mt-3 font-medium leading-relaxed text-[#1E1A16]">
                    {k.officeAddress}
                  </p>
                </div>

                <div className="space-y-3 border-t border-[#1F6B3A]/15 pt-5 lg:col-span-6 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
                  <div className="flex flex-wrap gap-3">
                    <a
                      href={`tel:${k.officePhone.replace(/\s+/g, '')}`}
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#C6DABF] bg-white px-4 py-2 text-sm font-semibold text-[#12442A] transition-colors hover:border-[#1F6B3A] hover:bg-[#E8F1E4]"
                    >
                      <Phone className="h-4 w-4 text-[#1F6B3A]" aria-hidden="true" />
                      <span>{k.officePhoneLabel}:</span>
                      <span className="tabular-nums">{k.officePhone}</span>
                    </a>
                    <a
                      href={`mailto:${k.officeEmail}`}
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#C6DABF] bg-white px-4 py-2 text-sm font-semibold text-[#12442A] transition-colors hover:border-[#1F6B3A] hover:bg-[#E8F1E4]"
                    >
                      <Mail className="h-4 w-4 text-[#1F6B3A]" aria-hidden="true" />
                      <span>{k.officeEmail}</span>
                    </a>
                  </div>
                  <p className="text-sm leading-relaxed text-[#5E5A52]">
                    {k.officeMeetingNote}
                  </p>
                </div>
              </div>
            </div>

            {/* Local Work Grid */}
            <div className="mt-14">
              <div className="max-w-2xl">
                <h2 className="font-heading text-2xl font-bold text-[#12442A] sm:text-3xl">
                  {k.localWorkHeading}
                </h2>
                <p className="mt-2.5 text-base leading-relaxed text-[#5E5A52]">
                  {k.localWorkIntro}
                </p>
              </div>

              <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {k.localWorks.map((work, idx) => (
                  <div
                    key={idx}
                    className="rounded-2xl border border-[#C6DABF] bg-[#FAF7EE] p-6 shadow-[0_4px_18px_-4px_rgba(18,68,42,0.07)] transition-all duration-200 hover:-translate-y-0.5"
                  >
                    <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#E8F1E4]">
                      <LocalWorkIcon icon={work.icon} />
                    </div>
                    <h3 className="mt-4 font-heading text-lg font-bold text-[#12442A]">
                      {work.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#1E1A16]">
                      {work.description}
                    </p>
                  </div>
                ))}
              </div>

              <p className="mt-6 text-sm font-medium text-[#12442A]">
                {k.localWorkFooterNote}
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Citizen Request Form (Rice Cream) */}
      <section id="citizen-request-form" className="bg-[#FAF7EE] py-16 sm:py-20">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
          <Reveal>
            <div className="mx-auto max-w-3xl rounded-2xl border border-[#C6DABF] bg-white p-6 shadow-[0_4px_20px_-4px_rgba(18,68,42,0.08)] sm:p-8">
              <div className="border-b border-[#1F6B3A]/10 pb-5">
                <h2 className="font-heading text-2xl font-bold text-[#12442A]">
                  {copy.kumbakonam.formHeading}
                </h2>
                <p className="mt-2 flex items-center gap-2 text-sm text-[#5E5A52]">
                  <Lock className="h-4 w-4 shrink-0 text-[#1F6B3A]" aria-hidden="true" />
                  <span>{f.privacyNote}</span>
                </p>
                <p className="mt-1.5 text-xs text-[#5E5A52]">{f.requiredNote}</p>
              </div>

              {submittedRef ? (
                <div
                  role="status"
                  className="mt-6 rounded-2xl border border-[#1F6B3A]/30 bg-[#E8F1E4]/85 p-6"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-[#1F6B3A]" />
                    <div className="min-w-0 flex-1">
                      <h3 className="font-heading text-lg font-semibold text-[#12442A]">
                        {f.successTitle}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-[#1E1A16]">
                        {f.successBody}
                      </p>

                      <div className="mt-4 flex flex-wrap items-center gap-3">
                        <span className="rounded-lg border border-[#1F6B3A]/25 bg-white px-3 py-1.5 text-xs font-bold tabular-nums text-[#12442A]">
                          Ref: {submittedRef}
                        </span>
                        <button
                          type="button"
                          onClick={handleCopyRef}
                          className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full border border-[#1F6B3A]/30 bg-white px-3.5 py-1.5 text-xs font-semibold text-[#1F6B3A] transition-colors hover:bg-[#1F6B3A] hover:text-white"
                        >
                          {copied ? (
                            <>
                              <Check className="h-3.5 w-3.5" />
                              <span>{f.copiedRef}</span>
                            </>
                          ) : (
                            <>
                              <Copy className="h-3.5 w-3.5" />
                              <span>{f.copyRef}</span>
                            </>
                          )}
                        </button>
                      </div>

                      <div className="mt-5 rounded-xl border border-[#C6DABF] bg-[#FAF7EE] p-4 text-xs leading-relaxed text-[#1E1A16]">
                        <p className="font-semibold text-[#12442A]">
                          {f.submittedSummaryHeading}
                        </p>
                        <dl className="mt-2 grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                          <div>
                            <dt className="inline font-medium text-[#5E5A52]">{f.name}: </dt>
                            <dd className="inline font-semibold">{name}</dd>
                          </div>
                          <div>
                            <dt className="inline font-medium text-[#5E5A52]">{f.phone}: </dt>
                            <dd className="inline font-semibold tabular-nums">+91 {phone}</dd>
                          </div>
                          <div>
                            <dt className="inline font-medium text-[#5E5A52]">{f.ward}: </dt>
                            <dd className="inline font-semibold">{ward}</dd>
                          </div>
                          <div>
                            <dt className="inline font-medium text-[#5E5A52]">{f.category}: </dt>
                            <dd className="inline font-semibold text-[#1F6B3A]">
                              {selectedCategory}
                            </dd>
                          </div>
                        </dl>
                        <p className="mt-2 border-t border-[#1F6B3A]/10 pt-2 text-[#5E5A52]">
                          {details}
                        </p>
                      </div>

                      <div className="mt-5 flex flex-wrap items-center gap-3">
                        {mailtoHref && (
                          <a
                            href={mailtoHref}
                            className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#F2B01E] px-5 py-2 text-sm font-semibold text-[#12442A] transition-colors duration-200 hover:bg-[#12442A] hover:text-white"
                          >
                            <Mail className="h-4 w-4" aria-hidden="true" />
                            <span>{f.sendViaEmail}</span>
                          </a>
                        )}
                        <button
                          type="button"
                          onClick={handleReset}
                          className="inline-flex min-h-[44px] items-center rounded-full bg-[#1F6B3A] px-5 py-2 text-sm font-semibold text-white transition-colors duration-200 hover:bg-[#F2B01E] hover:text-[#12442A]"
                        >
                          {f.sendAnother}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-6">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="kmb-name"
                        className="block text-sm font-semibold text-[#12442A]"
                      >
                        {f.name} <span className="text-[#9B1B30]">*</span>
                      </label>
                      <input
                        id="kmb-name"
                        type="text"
                        autoComplete="name"
                        value={name}
                        onChange={(e) => {
                          setName(e.target.value);
                          if (errors.name) {
                            setErrors((prev) => ({
                              ...prev,
                              name: validateField('name', e.target.value),
                            }));
                          }
                        }}
                        onBlur={() =>
                          setErrors((prev) => ({
                            ...prev,
                            name: validateField('name', name),
                          }))
                        }
                        placeholder={f.namePlaceholder}
                        aria-invalid={Boolean(errors.name)}
                        className={`${inputBase} ${
                          errors.name
                            ? 'border-[#9B1B30] focus:border-[#9B1B30] focus:ring-[#9B1B30]/40'
                            : 'border-[#C6DABF] focus:border-[#1F6B3A] focus:ring-[#1F6B3A]'
                        }`}
                      />
                      {errors.name && (
                        <p className="mt-1.5 flex items-center gap-1 text-xs font-medium text-[#9B1B30]">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                          <span>{errors.name}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="kmb-phone"
                        className="block text-sm font-semibold text-[#12442A]"
                      >
                        {f.phone} <span className="text-[#9B1B30]">*</span>
                      </label>
                      <div className="relative mt-1.5">
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-sm font-semibold tabular-nums text-[#12442A]/75"
                        >
                          +91
                        </span>
                        <input
                          id="kmb-phone"
                          type="tel"
                          inputMode="numeric"
                          autoComplete="tel-national"
                          maxLength={10}
                          value={phone}
                          onChange={(e) => handlePhoneChange(e.target.value)}
                          onBlur={() =>
                            setErrors((prev) => ({
                              ...prev,
                              phone: validateField('phone', phone),
                            }))
                          }
                          placeholder={f.phonePlaceholder}
                          aria-invalid={Boolean(errors.phone)}
                          className={`w-full rounded-xl border bg-[#E8F1E4]/55 py-3 pl-12 pr-4 text-sm tabular-nums text-[#1E1A16] placeholder-[#5E5A52]/70 transition-all duration-150 focus:bg-white focus:outline-none focus:ring-2 ${
                            errors.phone
                              ? 'border-[#9B1B30] focus:border-[#9B1B30] focus:ring-[#9B1B30]/40'
                              : 'border-[#C6DABF] focus:border-[#1F6B3A] focus:ring-[#1F6B3A]'
                          }`}
                        />
                      </div>
                      {errors.phone ? (
                        <p className="mt-1.5 flex items-center gap-1 text-xs font-medium text-[#9B1B30]">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                          <span>{errors.phone}</span>
                        </p>
                      ) : (
                        <p className="mt-1.5 text-xs text-[#5E5A52]">{f.phoneHint}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="kmb-ward"
                      className="block text-sm font-semibold text-[#12442A]"
                    >
                      {f.ward} <span className="text-[#9B1B30]">*</span>
                    </label>
                    <input
                      id="kmb-ward"
                      type="text"
                      value={ward}
                      onChange={(e) => {
                        setWard(e.target.value);
                        if (errors.ward) {
                          setErrors((prev) => ({
                            ...prev,
                            ward: validateField('ward', e.target.value),
                          }));
                        }
                      }}
                      onBlur={() =>
                        setErrors((prev) => ({
                          ...prev,
                          ward: validateField('ward', ward),
                        }))
                      }
                      placeholder={f.wardPlaceholder}
                      aria-invalid={Boolean(errors.ward)}
                      className={`${inputBase} ${
                        errors.ward
                          ? 'border-[#9B1B30] focus:border-[#9B1B30] focus:ring-[#9B1B30]/40'
                          : 'border-[#C6DABF] focus:border-[#1F6B3A] focus:ring-[#1F6B3A]'
                      }`}
                    />
                    {errors.ward && (
                      <p className="mt-1.5 flex items-center gap-1 text-xs font-medium text-[#9B1B30]">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                        <span>{errors.ward}</span>
                      </p>
                    )}
                  </div>

                  {/* Issue Category Interactive Selector */}
                  <div>
                    <span
                      id="kmb-category-label"
                      className="block text-sm font-semibold text-[#12442A]"
                    >
                      {f.category} <span className="text-[#9B1B30]">*</span>
                    </span>
                    <div
                      role="radiogroup"
                      aria-labelledby="kmb-category-label"
                      className="mt-2 flex flex-wrap gap-2"
                    >
                      {f.categories.map((cat, idx) => {
                        const isSelected = categoryIndex === idx;
                        return (
                          <button
                            key={cat}
                            type="button"
                            role="radio"
                            aria-checked={isSelected}
                            onClick={() => setCategoryIndex(idx)}
                            className={`min-h-[42px] rounded-full border px-4 py-2 text-sm font-semibold transition-colors duration-200 ${
                              isSelected
                                ? 'border-[#1F6B3A] bg-[#1F6B3A] text-white'
                                : 'border-[#C6DABF] bg-[#E8F1E4]/60 text-[#12442A] hover:border-[#1F6B3A]/50 hover:bg-[#E8F1E4]'
                            }`}
                          >
                            {cat}
                          </button>
                        );
                      })}
                    </div>
                    <p className="mt-2 text-xs text-[#5E5A52]">{selectedCategoryHint}</p>
                  </div>

                  <div>
                    <div className="flex items-baseline justify-between gap-2">
                      <label
                        htmlFor="kmb-details"
                        className="block text-sm font-semibold text-[#12442A]"
                      >
                        {f.details} <span className="text-[#9B1B30]">*</span>
                      </label>
                      <span className="text-xs tabular-nums text-[#5E5A52]">
                        {details.length} / {MAX_DETAILS_LENGTH} {f.charactersLabel}
                      </span>
                    </div>
                    <textarea
                      id="kmb-details"
                      rows={4}
                      maxLength={MAX_DETAILS_LENGTH}
                      value={details}
                      onChange={(e) => {
                        setDetails(e.target.value);
                        if (errors.details) {
                          setErrors((prev) => ({
                            ...prev,
                            details: validateField('details', e.target.value),
                          }));
                        }
                      }}
                      onBlur={() =>
                        setErrors((prev) => ({
                          ...prev,
                          details: validateField('details', details),
                        }))
                      }
                      placeholder={f.detailsPlaceholder}
                      aria-invalid={Boolean(errors.details)}
                      className={`${inputBase} ${
                        errors.details
                          ? 'border-[#9B1B30] focus:border-[#9B1B30] focus:ring-[#9B1B30]/40'
                          : 'border-[#C6DABF] focus:border-[#1F6B3A] focus:ring-[#1F6B3A]'
                      }`}
                    />
                    {errors.details && (
                      <p className="mt-1.5 flex items-center gap-1 text-xs font-medium text-[#9B1B30]">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                        <span>{errors.details}</span>
                      </p>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <button
                      type="submit"
                      className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-[#1F6B3A] px-7 py-3 text-sm font-semibold text-white transition-colors duration-200 hover:bg-[#F2B01E] hover:text-[#12442A]"
                    >
                      <Send className="h-4 w-4" aria-hidden="true" />
                      <span>{f.submit}</span>
                    </button>

                    {(name || phone || ward || details) && (
                      <button
                        type="button"
                        onClick={handleReset}
                        className="inline-flex min-h-[44px] items-center justify-center rounded-full border border-[#C6DABF] bg-transparent px-5 py-2.5 text-sm font-medium text-[#5E5A52] transition-colors duration-200 hover:border-[#12442A] hover:text-[#12442A]"
                      >
                        {f.clearForm}
                      </button>
                    )}
                  </div>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
