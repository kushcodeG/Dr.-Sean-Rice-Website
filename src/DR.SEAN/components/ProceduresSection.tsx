import React from 'react';
import { ArrowUpRight, CalendarCheck, SlidersHorizontal } from 'lucide-react';
import {
  BEFORE_AFTER_CASES,
  CLINIC_INFO,
  PROCEDURES,
  ProcedureItem,
} from '../data/clinicData';
import { ComparisonDiagram } from './ComparisonDiagram';

interface ProceduresSectionProps {
  onSelectProcedureForBooking: (category: string) => void;
  onOpenBeforeAfterCategory: (category: ProcedureItem['category']) => void;
}

export const ProceduresSection: React.FC<ProceduresSectionProps> = ({
  onSelectProcedureForBooking,
  onOpenBeforeAfterCategory,
}) => {
  const featured = PROCEDURES.find((p) => p.featured) ?? PROCEDURES[0];
  const secondary = PROCEDURES.filter((p) => p.id !== featured.id);
  const lblCase =
    BEFORE_AFTER_CASES.find((c) => c.category === 'LBL') ?? BEFORE_AFTER_CASES[0];

  const mapCategoryToConsultId = (cat: ProcedureItem['category']) => {
    switch (cat) {
      case 'LBL':
        return 'lbl';
      case 'Body':
        return 'body';
      case 'Facial':
        return 'facial';
      case 'Breast':
        return 'breast';
    }
  };

  return (
    <section id="procedures" className="py-16 lg:py-24 border-t border-[#D6E0D8] bg-white">
      <div className="max-w-[1240px] mx-auto px-5 sm:px-8">
        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-[#D6E0D8]">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs sm:text-sm font-medium text-[#14533C]">
              Surgical &amp; Non-Surgical Artistry
            </p>
            <h2
              className="font-serif-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#0C2B20] tracking-tight"
              style={{ textWrap: 'balance' }}
            >
              Signature Procedures Tailored to Natural Proportion
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#52635A] max-w-sm">
            Every treatment plan is personally engineered by Dr. Sean Rice to respect
            your anatomy, lifestyle, and recovery goals.
          </p>
        </div>

        {/* Marquee Feature: 01. The LBL (@liquidbuttlift) */}
        <div
          id="the-lbl"
          className="mt-10 rounded-xl border border-[#D6E0D8] bg-[#F6F8F6] overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch"
        >
          <div className="lg:col-span-6 p-5 sm:p-7 bg-white border-b lg:border-b-0 lg:border-r border-[#D6E0D8] flex flex-col justify-between gap-4">
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs font-medium text-[#14533C]">
                Pioneered in Toronto · {CLINIC_INFO.instagramHandle}
              </p>
              <span className="text-xs text-[#52635A]">{lblCase.caseCode}</span>
            </div>
            <ComparisonDiagram caseItem={lblCase} />
          </div>

          <div className="lg:col-span-6 p-7 sm:p-10 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-xs font-medium text-[#14533C]">
                <span>{featured.number}. Signature Innovation</span>
                <span aria-hidden="true">·</span>
                <span>{featured.anesthesia}</span>
              </div>

              <h3 className="font-serif-display text-3xl font-semibold text-[#0C2B20]">
                {featured.title}
              </h3>

              <p className="text-sm sm:text-base text-[#41544A] leading-relaxed">
                {featured.summary}
              </p>

              <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-4 border-t border-[#D6E0D8]">
                <div>
                  <p className="text-xs text-[#52635A]">Typical Recovery</p>
                  <p className="mt-1 text-sm font-semibold text-[#0C2B20]">
                    {featured.recovery}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-[#52635A]">Anesthesia Protocol</p>
                  <p className="mt-1 text-sm font-semibold text-[#0C2B20]">
                    {featured.anesthesia}
                  </p>
                </div>
              </div>

              <ul className="space-y-2 pt-2 text-sm text-[#374B41]">
                {featured.highlights.map((item) => (
                  <li key={item} className="flex items-baseline gap-2.5">
                    <span className="text-[#14533C] font-semibold" aria-hidden="true">
                      —
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => onSelectProcedureForBooking('lbl')}
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-white bg-[#14533C] hover:bg-[#0E3E2D] rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <CalendarCheck className="w-4 h-4" />
                <span>Book LBL Assessment</span>
              </button>

              <button
                type="button"
                onClick={() => onOpenBeforeAfterCategory('LBL')}
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-[#0C2B20] bg-white hover:bg-[#E9EFEA] border border-[#D6E0D8] rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <SlidersHorizontal className="w-4 h-4 text-[#14533C]" />
                <span>View LBL Before &amp; After</span>
              </button>
            </div>
          </div>
        </div>

        {/* Secondary Numbered Surgical Specialties */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          {secondary.map((proc) => (
            <article
              key={proc.id}
              className="rounded-xl border border-[#D6E0D8] bg-[#F6F8F6] p-6 sm:p-7 flex flex-col justify-between space-y-6"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs text-[#52635A]">
                  <span className="font-semibold text-[#14533C] tabular-nums">
                    {proc.number}. {proc.category}
                  </span>
                  <span>{proc.recovery}</span>
                </div>

                <h3 className="font-serif-display text-2xl font-semibold text-[#0C2B20]">
                  {proc.title}
                </h3>

                <p className="text-sm text-[#41544A] leading-relaxed">
                  {proc.summary}
                </p>

                <ul className="pt-2 space-y-1.5 text-xs sm:text-sm text-[#374B41] border-t border-[#D6E0D8]">
                  {proc.highlights.map((item) => (
                    <li key={item} className="flex items-baseline gap-2">
                      <span className="text-[#14533C]" aria-hidden="true">
                        ·
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-2 flex items-center justify-between gap-3 border-t border-[#D6E0D8]">
                <button
                  type="button"
                  onClick={() => onOpenBeforeAfterCategory(proc.category)}
                  className="text-xs sm:text-sm font-medium text-[#0C2B20] hover:text-[#14533C] transition-colors cursor-pointer whitespace-nowrap"
                >
                  Compare Results
                </button>

                <button
                  type="button"
                  onClick={() =>
                    onSelectProcedureForBooking(mapCategoryToConsultId(proc.category))
                  }
                  className="inline-flex items-center gap-1 text-xs sm:text-sm font-semibold text-[#14533C] hover:text-[#0E3E2D] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>Consult</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
