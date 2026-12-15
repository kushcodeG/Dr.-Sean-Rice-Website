import React, { useEffect } from 'react';
import { CalendarCheck, Phone, SlidersHorizontal, X } from 'lucide-react';
import {
  BEFORE_AFTER_CASES,
  BeforeAfterCase,
  CLINIC_INFO,
  ProcedureItem,
} from '../data/clinicData';
import { ComparisonDiagram } from './ComparisonDiagram';

interface BeforeAfterSidebarProps {
  isOpen: boolean;
  onClose: () => void;
  onOpen: () => void;
  activeCategory: 'All' | ProcedureItem['category'];
  onSelectCategory: (cat: 'All' | ProcedureItem['category']) => void;
  selectedCaseId: string;
  onSelectCaseId: (id: string) => void;
  onBookFromCase: (category: ProcedureItem['category']) => void;
}

const CATEGORIES: Array<{ id: 'All' | ProcedureItem['category']; label: string }> = [
  { id: 'All', label: 'All' },
  { id: 'LBL', label: 'The LBL' },
  { id: 'Body', label: 'Body' },
  { id: 'Facial', label: 'Facial' },
  { id: 'Breast', label: 'Breast' },
];

export const BeforeAfterSidebar: React.FC<BeforeAfterSidebarProps> = ({
  isOpen,
  onClose,
  onOpen,
  activeCategory,
  onSelectCategory,
  selectedCaseId,
  onSelectCaseId,
  onBookFromCase,
}) => {
  const filteredCases =
    activeCategory === 'All'
      ? BEFORE_AFTER_CASES
      : BEFORE_AFTER_CASES.filter((c) => c.category === activeCategory);

  const activeCase: BeforeAfterCase =
    filteredCases.find((c) => c.id === selectedCaseId) ??
    filteredCases[0] ??
    BEFORE_AFTER_CASES[0];

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  return (
    <>
      {/* Persistent Right-Edge Vertical Tab on Desktop (clean trigger for Before & After Sidebar) */}
      {!isOpen && (
        <button
          type="button"
          onClick={onOpen}
          aria-label="Open Before and After Sidebar"
          className="hidden lg:flex fixed right-0 top-1/2 -translate-y-1/2 z-30 flex-col items-center gap-2.5 py-4 px-2.5 bg-[#0C2B20] hover:bg-[#14533C] text-white rounded-l-xl border border-r-0 border-[#B6955E]/50 shadow-lg transition-colors cursor-pointer"
        >
          <SlidersHorizontal className="w-4 h-4 text-[#D6C098]" />
          <span
            className="text-xs font-medium tracking-wide whitespace-nowrap"
            style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}
          >
            Before &amp; After
          </span>
        </button>
      )}

      {/* Slide-Over Sidebar Backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#071812]/55 backdrop-blur-[2px] flex justify-end"
          onClick={onClose}
        >
          <aside
            role="dialog"
            aria-modal="true"
            aria-label="Before and After Clinical Results Sidebar"
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[540px] h-full bg-[#F6F8F6] border-l border-[#D6E0D8] shadow-2xl flex flex-col"
          >
            {/* Sidebar Header */}
            <div className="px-6 py-5 bg-white border-b border-[#D6E0D8] flex items-center justify-between gap-4">
              <div>
                <p className="text-xs font-medium text-[#14533C]">
                  Dr. Sean Rice · Clinical Portfolio
                </p>
                <h2 className="font-serif-display text-2xl font-semibold text-[#0C2B20]">
                  Before &amp; After Sidebar
                </h2>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close Before and After Sidebar"
                className="w-10 h-10 rounded-lg border border-[#D6E0D8] bg-[#F6F8F6] hover:bg-[#E9EFEA] text-[#0C2B20] flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Interactive Category Filter Bar */}
            <div className="px-6 py-3.5 bg-white border-b border-[#D6E0D8]">
              <div className="flex items-center gap-1.5 p-1 bg-[#E9EFEA] rounded-lg overflow-x-auto">
                {CATEGORIES.map((cat) => {
                  const isActive = activeCategory === cat.id;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => {
                        onSelectCategory(cat.id);
                        const firstMatch =
                          cat.id === 'All'
                            ? BEFORE_AFTER_CASES[0]
                            : BEFORE_AFTER_CASES.find((c) => c.category === cat.id);
                        if (firstMatch) onSelectCaseId(firstMatch.id);
                      }}
                      className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        isActive
                          ? 'bg-white text-[#0C2B20] shadow-sm'
                          : 'text-[#52635A] hover:text-[#0C2B20]'
                      }`}
                    >
                      {cat.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Scrollable Body: Comparison Slider + Case List + Metrics */}
            <div className="flex-1 overflow-y-auto px-6 py-5 space-y-6">
              {/* Active Case Header */}
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-xs text-[#52635A]">
                  <span className="font-semibold text-[#14533C]">
                    {activeCase.caseCode}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{activeCase.patientAgeRange}</span>
                  <span aria-hidden="true">·</span>
                  <span>{activeCase.timeframe}</span>
                </div>
                <h3 className="font-serif-display text-2xl font-semibold text-[#0C2B20]">
                  {activeCase.procedureTitle}
                </h3>
                <p className="text-xs text-[#52635A]">{activeCase.technique}</p>
              </div>

              {/* Interactive Drag-to-Compare Diagram */}
              <ComparisonDiagram caseItem={activeCase} compact />

              {/* Clinical Assessment Notes */}
              <p className="text-sm text-[#374B41] leading-relaxed">
                {activeCase.clinicalNotes}
              </p>

              {/* Before vs. After Quantitative Measurements */}
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-lg border border-[#D6E0D8] bg-white p-3.5 space-y-2">
                  <p className="text-xs font-semibold text-[#52635A]">
                    Baseline Assessment
                  </p>
                  <div className="space-y-1.5">
                    {activeCase.beforeMetrics.map((m) => (
                      <div
                        key={m.label}
                        className="flex items-center justify-between text-xs gap-2"
                      >
                        <span className="text-[#52635A]">{m.label}</span>
                        <span className="font-medium text-[#111C17] tabular-nums">
                          {m.value}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="rounded-lg border border-[#14533C]/30 bg-[#E9EFEA] p-3.5 space-y-2">
                  <p className="text-xs font-semibold text-[#14533C]">
                    Post-Treatment Outcome
                  </p>
                  <div className="space-y-1.5">
                    {activeCase.afterMetrics.map((m) => (
                      <div
                        key={m.label}
                        className="flex items-center justify-between text-xs gap-2"
                      >
                        <span className="text-[#374B41]">{m.label}</span>
                        <span className="font-semibold text-[#0C2B20] tabular-nums">
                          {m.value}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Case Selector List */}
              <div className="space-y-2.5 pt-2 border-t border-[#D6E0D8]">
                <p className="text-xs font-semibold text-[#52635A]">
                  Browse Cases ({filteredCases.length})
                </p>
                <div className="space-y-2">
                  {filteredCases.map((item) => {
                    const selected = item.id === activeCase.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => onSelectCaseId(item.id)}
                        className={`w-full text-left px-4 py-3 rounded-lg border transition-colors flex items-center justify-between gap-3 cursor-pointer ${
                          selected
                            ? 'bg-[#0C2B20] border-[#0C2B20] text-white'
                            : 'bg-white border-[#D6E0D8] text-[#111C17] hover:bg-[#E9EFEA]'
                        }`}
                      >
                        <div className="min-w-0">
                          <p
                            className={`text-[11px] ${
                              selected ? 'text-[#D6C098]' : 'text-[#52635A]'
                            }`}
                          >
                            {item.caseCode} · {item.timeframe}
                          </p>
                          <p className="text-sm font-medium truncate">
                            {item.procedureTitle}
                          </p>
                        </div>
                        <span
                          className={`text-xs font-medium shrink-0 ${
                            selected ? 'text-[#D6C098]' : 'text-[#14533C]'
                          }`}
                        >
                          {selected ? 'Active' : 'View'}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Sidebar Conversion Footer */}
            <div className="p-5 bg-white border-t border-[#D6E0D8] space-y-2.5">
              <button
                type="button"
                onClick={() => onBookFromCase(activeCase.category)}
                className="w-full py-3 px-5 bg-[#14533C] hover:bg-[#0E3E2D] text-white text-sm font-medium rounded-lg flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <CalendarCheck className="w-4 h-4" />
                <span>Book Consultation for {activeCase.category}</span>
              </button>
              <a
                href={CLINIC_INFO.phoneHref}
                className="w-full py-2.5 px-4 border border-[#D6E0D8] hover:bg-[#F6F8F6] text-[#0C2B20] text-xs font-medium rounded-lg flex items-center justify-center gap-2 transition-colors tabular-nums"
              >
                <Phone className="w-3.5 h-3.5 text-[#14533C]" />
                <span>In-Clinic Photo Review · Call/Text {CLINIC_INFO.phoneDisplay}</span>
              </a>
            </div>
          </aside>
        </div>
      )}
    </>
  );
};
