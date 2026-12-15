import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicData';

interface HeaderProps {
  onOpenBeforeAfter: () => void;
  onBookClick: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenBeforeAfter, onBookClick }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (sectionId: string) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-[#F6F8F6]/92 backdrop-blur-md border-b border-[#D6E0D8]">
      <div className="max-w-[1240px] mx-auto px-5 sm:px-8 h-[72px] flex items-center justify-between gap-8">
        {/* Zone 1: Single-line brand wordmark */}
        <a
          href="#top"
          className="font-serif-display text-2xl font-semibold tracking-tight text-[#0C2B20] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#14533C]"
        >
          {CLINIC_INFO.doctorName}
        </a>

        {/* Zone 2: 4 concise single-line navigation links */}
        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#374B41]"
        >
          <a
            href="#the-lbl"
            className="hover:text-[#0C2B20] transition-colors whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:border-[#14533C]"
          >
            The LBL
          </a>
          <a
            href="#procedures"
            className="hover:text-[#0C2B20] transition-colors whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:border-[#14533C]"
          >
            Procedures
          </a>
          <a
            href="#clinic-interior"
            className="hover:text-[#0C2B20] transition-colors whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:border-[#14533C]"
          >
            Yorkville Clinic
          </a>
          <button
            type="button"
            onClick={onOpenBeforeAfter}
            className="hover:text-[#0C2B20] transition-colors whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:border-[#14533C] cursor-pointer"
          >
            Before &amp; After
          </button>
        </nav>

        {/* Zone 3: 1 Primary CTA Action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onBookClick}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-sm font-medium text-white bg-[#14533C] hover:bg-[#0E3E2D] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14533C]"
          >
            Book Consultation
          </button>

          <button
            type="button"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-[#D6E0D8] bg-white text-[#0C2B20] cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-[#D6E0D8] bg-white px-5 py-5 space-y-3">
          <div className="flex flex-col space-y-2 text-base font-medium text-[#111C17]">
            <button
              type="button"
              onClick={() => handleNavClick('the-lbl')}
              className="text-left py-2.5 border-b border-[#E9EFEA]"
            >
              The LBL
            </button>
            <button
              type="button"
              onClick={() => handleNavClick('procedures')}
              className="text-left py-2.5 border-b border-[#E9EFEA]"
            >
              Procedures
            </button>
            <button
              type="button"
              onClick={() => handleNavClick('clinic-interior')}
              className="text-left py-2.5 border-b border-[#E9EFEA]"
            >
              Yorkville Clinic
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenBeforeAfter();
              }}
              className="text-left py-2.5 border-b border-[#E9EFEA]"
            >
              Before &amp; After Gallery
            </button>
          </div>
          <div className="pt-2 flex flex-col gap-2.5">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onBookClick();
              }}
              className="w-full py-3 px-4 bg-[#14533C] text-white text-sm font-medium rounded-lg"
            >
              Book Consultation
            </button>
            <a
              href={CLINIC_INFO.phoneHref}
              className="w-full py-2.5 px-4 border border-[#D6E0D8] text-center text-sm font-medium text-[#0C2B20] rounded-lg tabular-nums"
            >
              Call or Text {CLINIC_INFO.phoneDisplay}
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
