import React from 'react';
import { Building2, GraduationCap, Sprout } from 'lucide-react';
import { IMAGES, SiteCopy } from '../data/siteContent';
import { BracketText, FigureImage } from '../components/BracketText';
import { Reveal } from '../components/MotionPrimitives';
import { PageHeader } from '../components/SharedBlocks';

interface SubPageProps {
  copy: SiteCopy;
}

export function AboutPage({ copy }: SubPageProps) {
  return (
    <div>
      <PageHeader title={copy.about.pageTitle} />

      {/* Bio + Stats (Rice Cream) */}
      <section className="bg-[#FAF7EE] py-16 sm:py-20">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
          <Reveal>
            <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-7">
                <h2 className="font-heading text-2xl font-bold text-[#12442A] sm:text-3xl">
                  {copy.about.heading}
                </h2>
                <p className="mt-4 text-base leading-[1.78] text-[#1E1A16] sm:text-[17px]">
                  {copy.about.bio}
                </p>

                <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="rounded-2xl border border-[#C6DABF] bg-[#E8F1E4]/65 p-5">
                    <p className="text-xs font-medium text-[#5E5A52]">
                      {copy.about.voteStatLabel}
                    </p>
                    <p className="mt-1 font-heading text-2xl font-bold tabular-nums text-[#1F6B3A]">
                      {copy.about.voteStatValue}
                    </p>
                  </div>
                  <div className="rounded-2xl border border-[#C6DABF] bg-[#E8F1E4]/65 p-5">
                    <p className="text-xs font-medium text-[#5E5A52]">
                      {copy.about.constituencyLabel}
                    </p>
                    <p className="mt-1 font-heading text-xl font-bold text-[#12442A]">
                      {copy.about.constituencyValue}
                    </p>
                  </div>
                </div>

                <p className="mt-6 text-sm leading-relaxed">
                  <BracketText text={copy.about.optionalBioNote} />
                </p>
              </div>

              <div className="lg:col-span-5">
                <FigureImage
                  src={IMAGES.ministerDesk}
                  alt={copy.about.imageAlt}
                  caption={copy.about.imageCaption}
                  swapLabel={copy.photoSwapLabel}
                  aspectClass="aspect-[4/3]"
                />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Journey Timeline (Soft Sage): vertical line in maroon, gold dots, date in green bold */}
      <section className="bg-[#E8F1E4] py-16 sm:py-20">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
          <Reveal>
            <h2 className="font-heading text-2xl font-bold text-[#12442A] sm:text-3xl">
              {copy.about.timelineHeading}
            </h2>

            <div className="relative mt-10 pl-8 sm:pl-10">
              {/* Vertical line in maroon */}
              <div
                aria-hidden="true"
                className="absolute bottom-2 left-3 top-2 w-0.5 bg-[#9B1B30]"
              />

              <ol className="space-y-7">
                {copy.about.timeline.map((item, idx) => (
                  <li key={idx} className="relative">
                    {/* Gold dot */}
                    <span
                      aria-hidden="true"
                      className="absolute -left-[26px] top-6 h-4 w-4 rounded-full border-2 border-[#9B1B30] bg-[#F2B01E] sm:-left-[34px]"
                    />
                    <div className="rounded-2xl border border-[#C6DABF] bg-[#FAF7EE] p-6 shadow-[0_4px_16px_-4px_rgba(18,68,42,0.07)]">
                      <p className="text-sm font-bold text-[#1F6B3A] tabular-nums">
                        {item.date}
                      </p>
                      <h3 className="mt-1 font-heading text-lg font-semibold text-[#12442A]">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#5E5A52] sm:text-base">
                        {item.detail}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Vision Statement Placeholder (Rice Cream) */}
      <section className="bg-[#FAF7EE] py-16 sm:py-20">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
          <Reveal>
            <div className="mx-auto max-w-3xl border-y border-[#1F6B3A]/20 py-10 text-center">
              <h2 className="font-heading text-xl font-bold text-[#12442A] sm:text-2xl">
                {copy.about.visionHeading}
              </h2>
              <p className="mt-4 text-base leading-relaxed">
                <BracketText text={copy.about.visionNote} />
              </p>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}

export function DepartmentPage({ copy }: SubPageProps) {
  return (
    <div>
      <PageHeader title={copy.department.pageTitle} />

      {/* Overview & Areas under the Minister (Rice Cream) */}
      <section className="bg-[#FAF7EE] py-16 sm:py-20">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
          <Reveal>
            <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-7">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#E8F1E4]">
                  <Sprout className="h-5 w-5 text-[#B47800]" strokeWidth={1.9} />
                </div>
                <h2 className="mt-5 font-heading text-2xl font-bold text-[#12442A] sm:text-3xl">
                  {copy.department.heading}
                </h2>
                <p className="mt-4 text-base leading-[1.78] text-[#1E1A16] sm:text-[17px]">
                  {copy.department.overview}
                </p>

                <div className="mt-8 rounded-2xl border border-[#C6DABF] bg-[#E8F1E4]/65 p-6">
                  <h3 className="font-heading text-lg font-semibold text-[#12442A]">
                    {copy.department.areasHeading}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed">
                    <BracketText text={copy.department.areasNote} />
                  </p>
                </div>
              </div>

              <div className="lg:col-span-5">
                <FigureImage
                  src={IMAGES.agriSeedsSoil}
                  alt={copy.department.imageAlt}
                  caption={copy.department.imageCaption}
                  swapLabel={copy.photoSwapLabel}
                  aspectClass="aspect-[4/3]"
                />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Related Institutions (Soft Sage) */}
      <section className="bg-[#E8F1E4] py-16 sm:py-20">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
          <Reveal>
            <h2 className="font-heading text-2xl font-bold text-[#12442A] sm:text-3xl">
              {copy.department.institutionsHeading}
            </h2>

            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
              <div className="rounded-2xl border border-[#C6DABF] bg-[#FAF7EE] p-6 shadow-[0_4px_18px_-4px_rgba(18,68,42,0.08)]">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#E8F1E4]">
                  <GraduationCap className="h-5 w-5 text-[#B47800]" strokeWidth={1.9} />
                </div>
                <h3 className="mt-4 font-heading text-lg font-semibold text-[#12442A]">
                  {copy.department.institutionName}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#5E5A52] sm:text-base">
                  {copy.department.institutionDesc}
                </p>
              </div>

              <div className="rounded-2xl border border-[#C6DABF] bg-[#FAF7EE] p-6 shadow-[0_4px_18px_-4px_rgba(18,68,42,0.08)]">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#E8F1E4]">
                  <Building2 className="h-5 w-5 text-[#B47800]" strokeWidth={1.9} />
                </div>
                <h3 className="mt-4 font-heading text-lg font-semibold text-[#12442A]">
                  {copy.department.heading}
                </h3>
                <p className="mt-2 text-sm leading-relaxed">
                  <BracketText text={copy.department.contactNote} />
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
