import React from 'react';
import { SlidersHorizontal } from 'lucide-react';
import {
  BEFORE_AFTER_CASES,
  ProcedureItem,
  TESTIMONIALS,
} from '../data/clinicData';
import { ComparisonDiagram } from './ComparisonDiagram';

interface ResultsProofSectionProps {
  selectedCaseId: string;
  onSelectCaseId: (id: string) => void;
  onOpenSidebar: (category?: 'All' | ProcedureItem['category']) => void;
}

export const ResultsProofSection: React.FC<ResultsProofSectionProps> = ({
  selectedCaseId,
  onSelectCaseId,
  onOpenSidebar,
}) => {
  const activeCase =
    BEFORE_AFTER_CASES.find((c) => c.id === selectedCaseId) ??
    BEFORE_AFTER_CASES[0];

  return (
    <section id="results" className="py-16 lg:py-24 bg-[#F6F8F6] border-t border-[#D6E0D8]">
      <div className="max-w-[1240px] mx-auto px-5 sm:px-8 space-y-14">
        {/* Embedded Before & After Split Preview + Sidebar Launcher */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Case Selector Sidebar List */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-3">
              <p className="text-xs sm:text-sm font-medium text-[#14533C]">
                Verified Anatomical Outcomes
              </p>
              <h2
                className="font-serif-display text-3xl sm:text-4xl font-semibold text-[#0C2B20] tracking-tight"
                style={{ textWrap: 'balance' }}
              >
                Before &amp; After Case Studies
              </h2>
              <p className="text-sm sm:text-base text-[#41544A] leading-relaxed">
                Inspect Dr. Rice’s proportional measurements directly below, or open
                the full Before &amp; After Sidebar to browse every specialty. Private
                patient photography is also available for review in-clinic at 129
                Yorkville Ave.
              </p>
            </div>

            <div className="space-y-2">
              {BEFORE_AFTER_CASES.slice(0, 4).map((item) => {
                const isSelected = item.id === activeCase.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onSelectCaseId(item.id)}
                    className={`w-full text-left px-4 py-3.5 rounded-xl border transition-colors flex items-center justify-between gap-4 cursor-pointer ${
                      isSelected
                        ? 'bg-white border-[#14533C] shadow-sm'
                        : 'bg-[#E9EFEA]/70 border-[#D6E0D8] hover:bg-white'
                    }`}
                  >
                    <div className="min-w-0">
                      <p className="text-xs text-[#52635A]">
                        {item.caseCode} · {item.timeframe}
                      </p>
                      <p className="text-sm font-semibold text-[#0C2B20] truncate">
                        {item.procedureTitle}
                      </p>
                    </div>
                    <span
                      className={`text-xs font-semibold shrink-0 ${
                        isSelected ? 'text-[#14533C]' : 'text-[#52635A]'
                      }`}
                    >
                      {item.category}
                    </span>
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => onOpenSidebar('All')}
              className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-white bg-[#0C2B20] hover:bg-[#14533C] rounded-lg transition-colors cursor-pointer"
            >
              <SlidersHorizontal className="w-4 h-4 text-[#D6C098]" />
              <span>Open Full Before &amp; After Sidebar</span>
            </button>
          </div>

          {/* Right Live Interactive Comparison Canvas */}
          <div className="lg:col-span-7 bg-white border border-[#D6E0D8] rounded-xl p-5 sm:p-7 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#D6E0D8] pb-4">
              <div>
                <p className="text-xs text-[#52635A]">
                  {activeCase.caseCode} · {activeCase.technique}
                </p>
                <h3 className="font-serif-display text-2xl font-semibold text-[#0C2B20]">
                  {activeCase.procedureTitle}
                </h3>
              </div>
              <span className="text-xs font-medium text-[#14533C] tabular-nums">
                {activeCase.timeframe}
              </span>
            </div>

            <ComparisonDiagram caseItem={activeCase} />

            <p className="text-sm text-[#41544A] leading-relaxed">
              {activeCase.clinicalNotes}
            </p>
          </div>
        </div>

        {/* Attributable Patient Testimonials (Adjacent to Proof) */}
        <div className="pt-10 border-t border-[#D6E0D8]">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-medium text-[#14533C]">Patient Voices</p>
              <h3 className="font-serif-display text-3xl font-semibold text-[#0C2B20] mt-1">
                Verified Yorkville Experiences
              </h3>
            </div>
            <p className="text-xs sm:text-sm text-[#52635A]">
              Real post-procedure recovery and symmetry outcomes
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((t) => (
              <blockquote
                key={t.id}
                className="rounded-xl border border-[#D6E0D8] bg-white p-6 flex flex-col justify-between space-y-5"
              >
                <p className="text-sm text-[#374B41] leading-relaxed">
                  “{t.quote}”
                </p>
                <footer className="pt-4 border-t border-[#E9EFEA] space-y-1">
                  <p className="text-sm font-semibold text-[#0C2B20]">{t.name}</p>
                  <p className="text-xs text-[#52635A]">
                    {t.procedure} · {t.location}
                  </p>
                  <p className="text-xs font-medium text-[#14533C] pt-1">
                    {t.outcome}
                  </p>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
