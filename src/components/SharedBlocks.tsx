import React from 'react';
import { ExternalLink, FileText } from 'lucide-react';
import { BracketText } from './BracketText';

interface PageHeaderProps {
  title: string;
  subtitle?: string;
}

export function PageHeader({ title, subtitle }: PageHeaderProps) {
  return (
    <section className="border-b border-[#1F6B3A]/15 bg-[#12442A] py-12 text-white sm:py-16">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        <div className="h-1 w-14 rounded-full bg-[#F2B01E]" aria-hidden="true" />
        <h1 className="mt-4 font-heading text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-[44px]">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#E8F1E4] sm:text-lg">
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
}

interface SourceReferenceRowProps {
  prefix: string;
  label: string;
  note?: string;
  href?: string;
}

export function SourceReferenceRow({ prefix, label, note, href }: SourceReferenceRowProps) {
  return (
    <div className="mt-5 flex flex-wrap items-start gap-2 border-t border-[#1F6B3A]/15 pt-4 text-xs text-[#5E5A52]">
      {href ? (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 font-semibold text-[#1F6B3A] underline decoration-[#1F6B3A]/40 underline-offset-2 transition-colors duration-200 hover:text-[#12442A] hover:decoration-[#12442A]"
        >
          <FileText className="h-3.5 w-3.5 shrink-0" />
          <span>{label}</span>
          <ExternalLink className="h-3 w-3 shrink-0" aria-hidden="true" />
        </a>
      ) : (
        <span className="inline-flex items-center gap-1.5 font-semibold text-[#1F6B3A]">
          <FileText className="h-3.5 w-3.5 shrink-0" />
          <span>{prefix}</span>
          <span>{label}</span>
          <ExternalLink className="h-3 w-3 shrink-0" aria-hidden="true" />
        </span>
      )}
      {note && (
        <>
          <span aria-hidden="true">·</span>
          <BracketText text={note} />
        </>
      )}
    </div>
  );
}
