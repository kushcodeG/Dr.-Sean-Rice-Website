import React, { useState } from 'react';
import { SlidersHorizontal } from 'lucide-react';
import {
  BEFORE_AFTER_CASES,
  CLINIC_INFO,
  ProcedureItem,
} from '../data/clinicData';
import { BeforeAfterSidebar } from './BeforeAfterSidebar';
import { BookingSystem } from './BookingSystem';
import { Header } from './Header';
import { HeroSection } from './HeroSection';
import { InteriorGallerySection } from './InteriorGallerySection';
import { ProceduresSection } from './ProceduresSection';
import { ResultsProofSection } from './ResultsProofSection';

export const DoctorPage: React.FC = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState<
    'All' | ProcedureItem['category']
  >('All');
  const [selectedCaseId, setSelectedCaseId] = useState<string>(
    BEFORE_AFTER_CASES[0].id
  );
  const [selectedConsultId, setSelectedConsultId] = useState<string>('lbl');

  const scrollToBooking = () => {
    const el = document.getElementById('booking');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectProcedureForBooking = (consultId: string) => {
    setSelectedConsultId(consultId);
    scrollToBooking();
  };

  const handleOpenSidebarWithCategory = (
    category: 'All' | ProcedureItem['category'] = 'All'
  ) => {
    setActiveCategory(category);
    if (category !== 'All') {
      const firstMatch = BEFORE_AFTER_CASES.find((c) => c.category === category);
      if (firstMatch) setSelectedCaseId(firstMatch.id);
    }
    setSidebarOpen(true);
  };

  const handleBookFromCase = (category: ProcedureItem['category']) => {
    const map: Record<ProcedureItem['category'], string> = {
      LBL: 'lbl',
      Body: 'body',
      Facial: 'facial',
      Breast: 'breast',
    };
    setSelectedConsultId(map[category]);
    setSidebarOpen(false);
    scrollToBooking();
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F8F6] text-[#111C17]">
      <Header
        onOpenBeforeAfter={() => handleOpenSidebarWithCategory('All')}
        onBookClick={scrollToBooking}
      />

      <main className="flex-1">
        <HeroSection
          onBookClick={scrollToBooking}
          onOpenBeforeAfter={() => handleOpenSidebarWithCategory('All')}
        />

        <ProceduresSection
          onSelectProcedureForBooking={handleSelectProcedureForBooking}
          onOpenBeforeAfterCategory={(cat) => handleOpenSidebarWithCategory(cat)}
        />

        <InteriorGallerySection />

        <ResultsProofSection
          selectedCaseId={selectedCaseId}
          onSelectCaseId={setSelectedCaseId}
          onOpenSidebar={(cat) => handleOpenSidebarWithCategory(cat ?? 'All')}
        />

        <BookingSystem
          selectedConsultId={selectedConsultId}
          onChangeConsultId={setSelectedConsultId}
        />
      </main>

      {/* Quiet Luxury Footer */}
      <footer className="bg-[#0C2B20] text-[#C5D8CB] border-t border-white/10">
        <div className="max-w-[1240px] mx-auto px-5 sm:px-8 py-12 flex flex-col md:flex-row md:items-center justify-between gap-8">
          <div className="space-y-1.5">
            <p className="font-serif-display text-2xl font-semibold text-white">
              {CLINIC_INFO.doctorName}
            </p>
            <p className="text-xs sm:text-sm">
              {CLINIC_INFO.title} · Creator of the LBL ({CLINIC_INFO.instagramHandle})
            </p>
            <p className="text-xs text-[#9FB8A8]">
              {CLINIC_INFO.addressLine1}, {CLINIC_INFO.addressLine2} ·{' '}
              <a
                href={CLINIC_INFO.phoneHref}
                className="text-white hover:underline tabular-nums"
              >
                {CLINIC_INFO.phoneDisplay}
              </a>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs sm:text-sm">
            <a href="#the-lbl" className="hover:text-white transition-colors">
              The LBL
            </a>
            <a href="#procedures" className="hover:text-white transition-colors">
              Procedures
            </a>
            <a
              href="#clinic-interior"
              className="hover:text-white transition-colors"
            >
              Yorkville Clinic
            </a>
            <button
              type="button"
              onClick={() => handleOpenSidebarWithCategory('All')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Before &amp; After
            </button>
            <button
              type="button"
              onClick={scrollToBooking}
              className="text-[#D6C098] hover:text-white font-medium transition-colors cursor-pointer"
            >
              Book Consultation
            </button>
          </div>
        </div>

        <div className="border-t border-white/10">
          <div className="max-w-[1240px] mx-auto px-5 sm:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#8FA599]">
            <span>
              © {new Date().getFullYear()} {CLINIC_INFO.doctorName} Plastic Surgery ·
              Toronto, Ontario
            </span>
            <span>Individual surgical and non-surgical outcomes vary by anatomy.</span>
          </div>
        </div>
      </footer>

      {/* Mobile Bottom Quick-Action Bar (compact <= 56px, well under 15% mobile height cap) */}
      <div className="lg:hidden fixed bottom-3 inset-x-4 z-30 flex items-center gap-2 bg-[#0C2B20]/95 backdrop-blur-md text-white p-1.5 rounded-xl border border-[#B6955E]/40 shadow-xl">
        <button
          type="button"
          onClick={() => handleOpenSidebarWithCategory('All')}
          className="flex-1 py-2 px-3 rounded-lg bg-white/10 text-xs font-medium flex items-center justify-center gap-1.5 whitespace-nowrap cursor-pointer"
        >
          <SlidersHorizontal className="w-3.5 h-3.5 text-[#D6C098]" />
          <span>Before &amp; After</span>
        </button>
        <button
          type="button"
          onClick={scrollToBooking}
          className="flex-1 py-2 px-3 rounded-lg bg-[#14533C] text-xs font-semibold text-white whitespace-nowrap cursor-pointer"
        >
          Book Consult
        </button>
      </div>

      {/* Interactive Before & After Sidebar */}
      <BeforeAfterSidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        onOpen={() => handleOpenSidebarWithCategory('All')}
        activeCategory={activeCategory}
        onSelectCategory={setActiveCategory}
        selectedCaseId={selectedCaseId}
        onSelectCaseId={setSelectedCaseId}
        onBookFromCase={handleBookFromCase}
      />
    </div>
  );
};
