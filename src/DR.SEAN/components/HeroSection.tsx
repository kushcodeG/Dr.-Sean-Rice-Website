import React, { useState } from 'react';
import { ArrowRight, MapPin, Phone, SlidersHorizontal } from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicData';

interface HeroSectionProps {
  onBookClick: () => void;
  onOpenBeforeAfter: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onBookClick,
  onOpenBeforeAfter,
}) => {
  const [portraitFailed, setPortraitFailed] = useState(false);

  return (
    <section id="top" className="relative pt-10 pb-14 lg:pt-16 lg:pb-20 overflow-hidden">
      <div className="max-w-[1240px] mx-auto px-5 sm:px-8">
        {/* 2-Column Hero Split: Copy Left + Circular Doctor Portrait Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: High-Converting Positioning & Primary CTA */}
          <div className="lg:col-span-7 space-y-6">
            {/* Unboxed Metadata Kicker (Zero-Pill Discipline) */}
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs sm:text-sm font-medium text-[#14533C]">
              <span>Renowned &amp; Board Certified Plastic Surgeon</span>
              <span aria-hidden="true" className="text-[#B6955E]">
                ·
              </span>
              <span>Toronto, Ontario</span>
            </div>

            <h1
              className="font-serif-display font-semibold text-[#0C2B20] leading-[1.06] tracking-tight"
              style={{
                fontSize: 'clamp(2.5rem, 4.4vw, 4.1rem)',
                textWrap: 'balance',
              }}
            >
              Architectural Plastic Surgery &amp; Creator of{' '}
              <span className="italic text-[#14533C]">The LBL</span>
            </h1>

            <p className="text-base sm:text-lg text-[#41544A] leading-relaxed max-w-xl">
              Dr. Sean Rice brings FRCSC board-certified surgical precision to Yorkville,
              combining bespoke facial, breast, and body artistry with his pioneering
              non-surgical{' '}
              <span className="font-semibold text-[#0C2B20]">
                @liquidbuttlift
              </span>{' '}
              protocol for natural, camera-ready proportions.
            </p>

            {/* Primary CTA + Secondary Action */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                type="button"
                onClick={onBookClick}
                className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-sm sm:text-base font-medium text-white bg-[#14533C] hover:bg-[#0E3E2D] rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14533C]"
              >
                <span>Book Private Consultation</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={onOpenBeforeAfter}
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm sm:text-base font-medium text-[#0C2B20] bg-white hover:bg-[#E9EFEA] border border-[#D6E0D8] rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <SlidersHorizontal className="w-4 h-4 text-[#14533C]" />
                <span>Before &amp; After Sidebar</span>
              </button>
            </div>

            {/* Direct Yorkville Contact Line */}
            <div className="pt-4 border-t border-[#D6E0D8] flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-[#41544A]">
              <a
                href={CLINIC_INFO.phoneHref}
                className="inline-flex items-center gap-2 font-medium text-[#0C2B20] hover:text-[#14533C] transition-colors tabular-nums"
              >
                <Phone className="w-4 h-4 text-[#14533C]" />
                <span>Call or Text {CLINIC_INFO.phoneDisplay}</span>
              </a>
              <span className="inline-flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#14533C]" />
                <span>
                  {CLINIC_INFO.addressLine1}, {CLINIC_INFO.addressLine2}
                </span>
              </span>
            </div>
          </div>

          {/* Right Column: Doctor Portrait Inside Architectural Circle Frame */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center">
            <div className="relative w-[290px] h-[290px] sm:w-[370px] sm:h-[370px] xl:w-[410px] xl:h-[410px] flex items-center justify-center">
              {/* Outer concentric architectural rings */}
              <div
                aria-hidden="true"
                className="absolute inset-0 rounded-full border border-[#7F1D1D]/30"
              />
              <div
                aria-hidden="true"
                className="absolute inset-3 rounded-full border-2 border-[#7F1D1D]/70"
              />

              {/* Circular Portrait Frame */}
              <div className="relative w-[256px] h-[256px] sm:w-[330px] sm:h-[330px] xl:w-[366px] xl:h-[366px] rounded-full overflow-hidden bg-[#E9EFEA] border-[5px] border-[#6B0F1A] shadow-lg">
                {!portraitFailed ? (
                  <img
                    src={CLINIC_INFO.portraitUrl}
                    alt="Dr. Sean Rice, Board Certified Toronto Plastic Surgeon"
                    referrerPolicy="no-referrer"
                    onError={() => setPortraitFailed(true)}
                    className="w-full h-full object-cover object-center"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#0C2B20] to-[#14533C] text-white p-6 text-center">
                    <span className="font-serif-display text-4xl font-semibold">
                      SR
                    </span>
                    <span className="mt-2 text-xs tracking-wide text-white/80">
                      Dr. Sean Rice, FRCSC
                    </span>
                  </div>
                )}
              </div>
            </div>

            {/* Quiet unboxed portrait caption */}
            <div className="mt-5 text-center space-y-0.5">
              <p className="font-serif-display text-xl font-semibold text-[#0C2B20]">
                {CLINIC_INFO.doctorName}, {CLINIC_INFO.credentials}
              </p>
              <p className="text-xs sm:text-sm text-[#52635A]">
                Creator of the LBL ({CLINIC_INFO.instagramHandle}) · Yorkville, Toronto
              </p>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Trust & Location Strip Below Hero Split */}
        <div className="mt-12 lg:mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-[#D6E0D8] bg-white rounded-xl divide-y sm:divide-y-0 sm:divide-x divide-[#D6E0D8]">
          <div className="p-5 sm:p-6">
            <p className="text-xs font-medium text-[#52635A]">Credentials</p>
            <p className="mt-1 font-serif-display text-xl font-semibold text-[#0C2B20]">
              Board Certified FRCSC
            </p>
            <p className="mt-1 text-xs text-[#52635A]">
              Royal College of Physicians &amp; Surgeons
            </p>
          </div>

          <div className="p-5 sm:p-6">
            <p className="text-xs font-medium text-[#52635A]">Signature Innovation</p>
            <p className="mt-1 font-serif-display text-xl font-semibold text-[#0C2B20]">
              Creator of The LBL
            </p>
            <p className="mt-1 text-xs text-[#52635A]">
              @liquidbuttlift Non-Surgical Lift
            </p>
          </div>

          <div className="p-5 sm:p-6">
            <p className="text-xs font-medium text-[#52635A]">Private Practice</p>
            <p className="mt-1 font-serif-display text-xl font-semibold text-[#0C2B20]">
              129 Yorkville Ave, Fl 3
            </p>
            <p className="mt-1 text-xs text-[#52635A]">Toronto, Ontario</p>
          </div>

          <div className="p-5 sm:p-6">
            <p className="text-xs font-medium text-[#52635A]">Direct Concierge</p>
            <a
              href={CLINIC_INFO.phoneHref}
              className="mt-1 block font-serif-display text-xl font-semibold text-[#14533C] hover:underline tabular-nums"
            >
              647-255-2700
            </a>
            <p className="mt-1 text-xs text-[#52635A]">Call or Text for Scheduling</p>
          </div>
        </div>
      </div>
    </section>
  );
};
