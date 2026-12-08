import React, { useState } from 'react';
import {
  AlertCircle,
  Calendar,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  Lock,
  Mail,
  MapPin,
  Send,
  X,
} from 'lucide-react';
import { SiteCopy } from '../data/siteContent';
import { NewsArticle } from '../types';
import { BracketText } from '../components/BracketText';
import { Reveal } from '../components/MotionPrimitives';
import { PageHeader } from '../components/SharedBlocks';

export function NewsPage({ copy }: { copy: SiteCopy }) {
  const [selectedSource, setSelectedSource] = useState<NewsArticle | null>(null);

  return (
    <div>
      <PageHeader title={copy.news.pageTitle} subtitle={copy.news.leadText} />

      <section className="bg-[#FAF7EE] py-16 sm:py-20">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
          <Reveal>
            <div className="space-y-6">
              {copy.news.items.map((item) => (
                <article
                  key={item.id}
                  className="rounded-2xl border border-[#C6DABF] bg-white p-6 shadow-[0_4px_18px_-4px_rgba(18,68,42,0.07)] transition-all duration-200 hover:-translate-y-0.5 sm:p-8"
                >
                  <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#1F6B3A]">
                    <Calendar className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <time className="tabular-nums">{item.date}</time>
                  </div>

                  <h2 className="mt-2.5 font-heading text-xl font-bold text-[#12442A] sm:text-2xl">
                    {item.headline}
                  </h2>

                  <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[#5E5A52] sm:text-base">
                    {item.summary}
                  </p>

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-[#1F6B3A]/10 pt-4">
                    {item.sourceUrl ? (
                      <a
                        href={item.sourceUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-[#1F6B3A] underline decoration-[#1F6B3A]/35 underline-offset-2 transition-colors duration-200 hover:text-[#12442A] hover:decoration-[#12442A]"
                      >
                        <span>{item.sourceLabel}</span>
                        <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setSelectedSource(item)}
                        className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-[#1F6B3A] transition-colors duration-200 hover:text-[#9B1B30]"
                      >
                        <span>{copy.sourcePlaceholderPrefix} {item.sourceLabel}</span>
                        <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      </button>
                    )}
                  </div>
                </article>
              ))}
            </div>

            <div className="mt-10 rounded-2xl border border-[#C6DABF] bg-[#E8F1E4]/60 p-6 text-sm leading-relaxed">
              <BracketText text={copy.news.formatNote} />
            </div>
          </Reveal>
        </div>
      </section>

      {selectedSource && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="source-dialog-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#12442A]/55 p-4 backdrop-blur-xs"
        >
          <div className="w-full max-w-lg rounded-2xl border border-[#C6DABF] bg-[#FAF7EE] p-6 shadow-xl sm:p-7">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold text-[#1F6B3A] tabular-nums">
                  {selectedSource.date}
                </p>
                <h3
                  id="source-dialog-title"
                  className="mt-1 font-heading text-lg font-bold text-[#12442A]"
                >
                  {copy.news.sourceModalTitle}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedSource(null)}
                aria-label={copy.news.sourceModalClose}
                className="flex h-10 w-10 items-center justify-center rounded-full bg-[#E8F1E4] text-[#12442A] transition-colors hover:bg-[#1F6B3A] hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <p className="mt-4 text-sm font-semibold text-[#1E1A16]">
              {selectedSource.headline}
            </p>
            <p className="mt-3 text-sm leading-relaxed">
              <BracketText text={selectedSource.sourceNote} />
            </p>

            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={() => setSelectedSource(null)}
                className="inline-flex min-h-[44px] items-center rounded-full bg-[#1F6B3A] px-6 py-2 text-sm font-semibold text-white transition-colors duration-200 hover:bg-[#F2B01E] hover:text-[#12442A]"
              >
                {copy.news.sourceModalClose}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

interface ContactErrors {
  name?: string;
  phone?: string;
  location?: string;
  message?: string;
}

const MAX_MESSAGE_LENGTH = 1000;

export function ContactPage({ copy }: { copy: SiteCopy }) {
  const f = copy.contact.fields;
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [location, setLocation] = useState('');
  const [topicIndex, setTopicIndex] = useState(0);
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<ContactErrors>({});
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const selectedTopic = f.topics[topicIndex] ?? f.topics[0];
  const selectedTopicHint = f.topicHints[topicIndex] ?? f.topicHints[0];

  const validateField = (field: keyof ContactErrors, value: string): string | undefined => {
    const trimmed = value.trim();
    if (field === 'name') {
      return trimmed ? undefined : f.errors.nameRequired;
    }
    if (field === 'phone') {
      const digits = value.replace(/\D/g, '');
      return digits.length === 10 ? undefined : f.errors.phoneInvalid;
    }
    if (field === 'location') {
      return trimmed ? undefined : f.errors.locationRequired;
    }
    if (field === 'message') {
      if (!trimmed) return f.errors.messageRequired;
      if (trimmed.length < 15) return f.errors.messageTooShort;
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
    const nextErrors: ContactErrors = {
      name: validateField('name', name),
      phone: validateField('phone', phone),
      location: validateField('location', location),
      message: validateField('message', message),
    };

    const filteredErrors = Object.fromEntries(
      Object.entries(nextErrors).filter(([, v]) => Boolean(v)),
    ) as ContactErrors;

    setErrors(filteredErrors);
    if (Object.keys(filteredErrors).length > 0) return;

    const refCode = `AGRI-${String(Date.now()).slice(-6)}`;
    setSubmittedRef(refCode);
    setCopied(false);
  };

  const handleReset = () => {
    setName('');
    setPhone('');
    setLocation('');
    setTopicIndex(0);
    setMessage('');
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
        `[${submittedRef}] ${selectedTopic} - ${name.trim()}`,
      )}&body=${encodeURIComponent(
        `${f.name}: ${name.trim()}\n${f.phone}: +91 ${phone}\n${f.location}: ${location.trim()}\n${f.topic}: ${selectedTopic}\n\n${message.trim()}`,
      )}`
    : undefined;

  const inputBase =
    'mt-1.5 w-full rounded-xl border bg-[#E8F1E4]/55 px-4 py-3 text-sm text-[#1E1A16] placeholder-[#5E5A52]/70 transition-all duration-150 focus:bg-white focus:outline-none focus:ring-2';

  return (
    <div>
      <PageHeader title={copy.contact.pageTitle} />

      <section className="bg-[#FAF7EE] py-16 sm:py-20">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
          <Reveal>
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
              {/* Write to the Minister Form */}
              <div className="lg:col-span-7">
                <div className="rounded-2xl border border-[#C6DABF] bg-white p-6 shadow-[0_4px_20px_-4px_rgba(18,68,42,0.08)] sm:p-8">
                  <div className="border-b border-[#1F6B3A]/10 pb-5">
                    <h2 className="font-heading text-2xl font-bold text-[#12442A]">
                      {copy.contact.formHeading}
                    </h2>
                    <p className="mt-2 flex items-center gap-2 text-sm text-[#5E5A52]">
                      <Lock className="h-4 w-4 shrink-0 text-[#1F6B3A]" aria-hidden="true" />
                      <span>{copy.contact.formNote}</span>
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
                                <dt className="inline font-medium text-[#5E5A52]">
                                  {f.location}:{' '}
                                </dt>
                                <dd className="inline font-semibold">{location}</dd>
                              </div>
                              <div>
                                <dt className="inline font-medium text-[#5E5A52]">{f.topic}: </dt>
                                <dd className="inline font-semibold text-[#1F6B3A]">
                                  {selectedTopic}
                                </dd>
                              </div>
                            </dl>
                            <p className="mt-2 border-t border-[#1F6B3A]/10 pt-2 text-[#5E5A52]">
                              {message}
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
                            htmlFor="contact-name"
                            className="block text-sm font-semibold text-[#12442A]"
                          >
                            {f.name} <span className="text-[#9B1B30]">*</span>
                          </label>
                          <input
                            id="contact-name"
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
                            htmlFor="contact-phone"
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
                              id="contact-phone"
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
                          htmlFor="contact-location"
                          className="block text-sm font-semibold text-[#12442A]"
                        >
                          {f.location} <span className="text-[#9B1B30]">*</span>
                        </label>
                        <input
                          id="contact-location"
                          type="text"
                          value={location}
                          onChange={(e) => {
                            setLocation(e.target.value);
                            if (errors.location) {
                              setErrors((prev) => ({
                                ...prev,
                                location: validateField('location', e.target.value),
                              }));
                            }
                          }}
                          onBlur={() =>
                            setErrors((prev) => ({
                              ...prev,
                              location: validateField('location', location),
                            }))
                          }
                          placeholder={f.locationPlaceholder}
                          aria-invalid={Boolean(errors.location)}
                          className={`${inputBase} ${
                            errors.location
                              ? 'border-[#9B1B30] focus:border-[#9B1B30] focus:ring-[#9B1B30]/40'
                              : 'border-[#C6DABF] focus:border-[#1F6B3A] focus:ring-[#1F6B3A]'
                          }`}
                        />
                        {errors.location && (
                          <p className="mt-1.5 flex items-center gap-1 text-xs font-medium text-[#9B1B30]">
                            <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                            <span>{errors.location}</span>
                          </p>
                        )}
                      </div>

                      {/* Topic Interactive Segmented Selector */}
                      <div>
                        <span
                          id="contact-topic-label"
                          className="block text-sm font-semibold text-[#12442A]"
                        >
                          {f.topic} <span className="text-[#9B1B30]">*</span>
                        </span>
                        <div
                          role="radiogroup"
                          aria-labelledby="contact-topic-label"
                          className="mt-2 flex flex-wrap gap-2"
                        >
                          {f.topics.map((item, idx) => {
                            const isSelected = topicIndex === idx;
                            return (
                              <button
                                key={item}
                                type="button"
                                role="radio"
                                aria-checked={isSelected}
                                onClick={() => setTopicIndex(idx)}
                                className={`min-h-[42px] rounded-full border px-4 py-2 text-sm font-semibold transition-colors duration-200 ${
                                  isSelected
                                    ? 'border-[#1F6B3A] bg-[#1F6B3A] text-white'
                                    : 'border-[#C6DABF] bg-[#E8F1E4]/60 text-[#12442A] hover:border-[#1F6B3A]/50 hover:bg-[#E8F1E4]'
                                }`}
                              >
                                {item}
                              </button>
                            );
                          })}
                        </div>
                        <p className="mt-2 text-xs text-[#5E5A52]">{selectedTopicHint}</p>
                      </div>

                      <div>
                        <div className="flex items-baseline justify-between gap-2">
                          <label
                            htmlFor="contact-message"
                            className="block text-sm font-semibold text-[#12442A]"
                          >
                            {f.message} <span className="text-[#9B1B30]">*</span>
                          </label>
                          <span className="text-xs tabular-nums text-[#5E5A52]">
                            {message.length} / {MAX_MESSAGE_LENGTH} {f.charactersLabel}
                          </span>
                        </div>
                        <textarea
                          id="contact-message"
                          rows={5}
                          maxLength={MAX_MESSAGE_LENGTH}
                          value={message}
                          onChange={(e) => {
                            setMessage(e.target.value);
                            if (errors.message) {
                              setErrors((prev) => ({
                                ...prev,
                                message: validateField('message', e.target.value),
                              }));
                            }
                          }}
                          onBlur={() =>
                            setErrors((prev) => ({
                              ...prev,
                              message: validateField('message', message),
                            }))
                          }
                          placeholder={f.messagePlaceholder}
                          aria-invalid={Boolean(errors.message)}
                          className={`${inputBase} ${
                            errors.message
                              ? 'border-[#9B1B30] focus:border-[#9B1B30] focus:ring-[#9B1B30]/40'
                              : 'border-[#C6DABF] focus:border-[#1F6B3A] focus:ring-[#1F6B3A]'
                          }`}
                        />
                        {errors.message && (
                          <p className="mt-1.5 flex items-center gap-1 text-xs font-medium text-[#9B1B30]">
                            <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                            <span>{errors.message}</span>
                          </p>
                        )}
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                        <div className="flex flex-wrap items-center gap-3">
                          <button
                            type="submit"
                            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-[#1F6B3A] px-7 py-3 text-sm font-semibold text-white transition-colors duration-200 hover:bg-[#F2B01E] hover:text-[#12442A]"
                          >
                            <Send className="h-4 w-4" aria-hidden="true" />
                            <span>{f.submit}</span>
                          </button>

                          {(name || phone || location || message) && (
                            <button
                              type="button"
                              onClick={handleReset}
                              className="inline-flex min-h-[44px] items-center justify-center rounded-full border border-[#C6DABF] bg-transparent px-5 py-2.5 text-sm font-medium text-[#5E5A52] transition-colors duration-200 hover:border-[#12442A] hover:text-[#12442A]"
                            >
                              {f.clearForm}
                            </button>
                          )}
                        </div>
                      </div>
                    </form>
                  )}
                </div>
              </div>

              {/* Offices Sidebar */}
              <div className="lg:col-span-5">
                <h2 className="font-heading text-2xl font-bold text-[#12442A]">
                  {copy.contact.officesHeading}
                </h2>

                <div className="mt-6 space-y-5">
                  {copy.contact.offices.map((office, idx) => (
                    <div
                      key={idx}
                      className="rounded-2xl border border-[#C6DABF] bg-[#E8F1E4]/65 p-6 shadow-[0_4px_16px_-4px_rgba(18,68,42,0.06)]"
                    >
                      <div className="flex items-start gap-3.5">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#FAF7EE]">
                          {office.icon === 'mail' ? (
                            <Mail className="h-5 w-5 text-[#B47800]" strokeWidth={1.9} />
                          ) : (
                            <MapPin className="h-5 w-5 text-[#B47800]" strokeWidth={1.9} />
                          )}
                        </div>
                        <div className="min-w-0 flex-1">
                          <h3 className="font-heading text-base font-semibold text-[#12442A]">
                            {office.title}
                          </h3>
                          <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-[#1E1A16]">
                            {office.entries.map((entry, entryIdx) => (
                              <li key={entryIdx}>
                                {entry.label && (
                                  <span className="font-semibold text-[#12442A]">
                                    {entry.label}:{' '}
                                  </span>
                                )}
                                {entry.href ? (
                                  <a
                                    href={entry.href}
                                    target={entry.href.startsWith('http') ? '_blank' : undefined}
                                    rel={
                                      entry.href.startsWith('http')
                                        ? 'noopener noreferrer'
                                        : undefined
                                    }
                                    className="font-medium text-[#1F6B3A] underline decoration-[#1F6B3A]/40 underline-offset-2 transition-colors hover:text-[#9B1B30]"
                                  >
                                    {entry.text}
                                  </a>
                                ) : (
                                  <span className="text-[#5E5A52]">{entry.text}</span>
                                )}
                                {entry.phone && entry.phoneHref && (
                                  <span className="block text-xs text-[#5E5A52]">
                                    <a
                                      href={entry.phoneHref}
                                      className="font-semibold tabular-nums text-[#1F6B3A] hover:underline"
                                    >
                                      {entry.phone}
                                    </a>
                                  </span>
                                )}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
