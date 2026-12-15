import React, { useState } from 'react';
import { Expand, MapPin, X } from 'lucide-react';
import { CLINIC_INFO, INTERIOR_GALLERY } from '../data/clinicData';

export const InteriorGallerySection: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const activeRoom = INTERIOR_GALLERY[activeIndex];

  const handleImageError = (id: string) => {
    setFailedImages((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <section
      id="clinic-interior"
      className="py-16 lg:py-24 bg-[#0C2B20] text-white"
    >
      <div className="max-w-[1240px] mx-auto px-5 sm:px-8">
        {/* Header Row */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-white/15">
          <div className="space-y-3 max-w-2xl">
            <div className="flex items-center gap-2 text-xs sm:text-sm font-medium text-[#C5D8CB]">
              <MapPin className="w-4 h-4 text-[#B6955E]" />
              <span>
                {CLINIC_INFO.addressLine1} · {CLINIC_INFO.addressLine2}
              </span>
            </div>
            <h2
              className="font-serif-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-white tracking-tight"
              style={{ textWrap: 'balance' }}
            >
              Inside Our Yorkville Sanctuary
            </h2>
          </div>

          <p className="text-sm sm:text-base text-[#C5D8CB] max-w-md leading-relaxed">
            Step off Yorkville Avenue onto Floor 3—crafted with deep emerald millwork,
            honed travertine, and private recovery suites for discretion and calm.
          </p>
        </div>

        {/* Main Interactive Gallery Split */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Featured Active Interior Photograph */}
          <div className="lg:col-span-8 flex flex-col">
            <div className="relative flex-1 min-h-[300px] sm:min-h-[430px] rounded-xl overflow-hidden bg-[#12382A] border border-white/15">
              {!failedImages[activeRoom.id] ? (
                <img
                  src={activeRoom.imageUrl}
                  alt={activeRoom.alt}
                  referrerPolicy="no-referrer"
                  onError={() => handleImageError(activeRoom.id)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-[#12382A] text-[#C5D8CB] p-8 text-center">
                  <div>
                    <p className="font-serif-display text-2xl text-white">
                      {activeRoom.title}
                    </p>
                    <p className="mt-2 text-sm">{CLINIC_INFO.addressLine1}</p>
                  </div>
                </div>
              )}

              {/* Contrast Scrim & Caption */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#071B14]/85 via-[#071B14]/20 to-transparent pointer-events-none" />

              <div className="absolute bottom-0 inset-x-0 p-6 sm:p-8 flex items-end justify-between gap-4">
                <div className="space-y-1.5 max-w-xl">
                  <p className="text-xs font-medium text-[#D6C098]">
                    {activeRoom.floorZone} · 129 Yorkville Ave
                  </p>
                  <h3 className="font-serif-display text-2xl sm:text-3xl font-semibold text-white">
                    {activeRoom.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#DCE7DF] leading-relaxed">
                    {activeRoom.description}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setLightboxOpen(true)}
                  aria-label={`Expand ${activeRoom.title} image`}
                  className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-lg bg-white/15 hover:bg-white/25 backdrop-blur-sm text-xs font-medium text-white border border-white/20 transition-colors cursor-pointer shrink-0"
                >
                  <Expand className="w-4 h-4" />
                  <span className="hidden sm:inline">Expand</span>
                </button>
              </div>
            </div>
          </div>

          {/* Right Selector Column: Multiple Interior Rooms */}
          <div className="lg:col-span-4 flex flex-col justify-between gap-3">
            {INTERIOR_GALLERY.map((room, index) => {
              const isSelected = index === activeIndex;
              return (
                <button
                  key={room.id}
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  className={`group text-left rounded-xl p-3.5 border transition-colors flex items-center gap-4 cursor-pointer ${
                    isSelected
                      ? 'bg-[#14533C] border-[#B6955E]/70 text-white'
                      : 'bg-[#103326] border-white/10 text-[#C5D8CB] hover:bg-[#143D2E] hover:border-white/25'
                  }`}
                >
                  <div className="w-20 h-16 rounded-lg overflow-hidden shrink-0 bg-[#0C2B20] border border-white/15">
                    {!failedImages[room.id] ? (
                      <img
                        src={room.imageUrl}
                        alt={room.title}
                        referrerPolicy="no-referrer"
                        onError={() => handleImageError(room.id)}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-xs">
                        Fl 3
                      </div>
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p
                      className={`text-xs ${
                        isSelected ? 'text-[#E3CEA6]' : 'text-[#9FB8A8]'
                      }`}
                    >
                      0{index + 1} · {room.floorZone}
                    </p>
                    <p className="mt-0.5 text-sm font-semibold text-white truncate">
                      {room.title}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Fullscreen Lightbox Modal */}
      {lightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeRoom.title}
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
          onClick={() => setLightboxOpen(false)}
        >
          <div
            className="relative max-w-5xl w-full bg-[#0C2B20] rounded-xl overflow-hidden border border-white/20"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxOpen(false)}
              aria-label="Close expanded view"
              className="absolute top-4 right-4 z-10 w-10 h-10 rounded-lg bg-black/60 hover:bg-black/80 text-white flex items-center justify-center cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
            <img
              src={activeRoom.imageUrl}
              alt={activeRoom.alt}
              referrerPolicy="no-referrer"
              className="w-full max-h-[75vh] object-contain bg-[#071B14]"
            />
            <div className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <p className="text-xs text-[#D6C098]">{activeRoom.floorZone}</p>
                <p className="font-serif-display text-2xl font-semibold text-white">
                  {activeRoom.title}
                </p>
              </div>
              <div className="flex items-center gap-2">
                {INTERIOR_GALLERY.map((room, idx) => (
                  <button
                    key={room.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                      idx === activeIndex
                        ? 'bg-[#14533C] text-white border border-[#B6955E]/60'
                        : 'bg-white/10 text-[#C5D8CB] hover:bg-white/20'
                    }`}
                  >
                    0{idx + 1}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
