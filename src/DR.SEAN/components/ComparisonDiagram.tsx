import React, { useEffect, useRef, useState } from 'react';
import { MoveHorizontal } from 'lucide-react';
import { BeforeAfterCase } from '../data/clinicData';

interface ComparisonDiagramProps {
  caseItem: BeforeAfterCase;
  compact?: boolean;
}

export const ComparisonDiagram: React.FC<ComparisonDiagramProps> = ({
  caseItem,
  compact = false,
}) => {
  const [sliderPos, setSliderPos] = useState(50);
  const [imgFailed, setImgFailed] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);

  useEffect(() => {
    setImgFailed(false);
  }, [caseItem.id]);

  const updatePosition = (clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const raw = ((clientX - rect.left) / rect.width) * 100;
    const clamped = Math.max(8, Math.min(92, raw));
    setSliderPos(Math.round(clamped));
  };

  return (
    <div className="space-y-3">
      {/* Always-Active Wipe Slider Label */}
      <div className="flex items-center justify-between gap-3">
        <span className="text-xs font-medium text-[#14533C]">
          Interactive Before &amp; After Wipe Slider
        </span>
        <span className="text-[11px] font-medium text-[#52635A] tabular-nums">
          Drag or slide to compare
        </span>
      </div>

      {/* Photographic Before & After Wipe Slider Viewport */}
      {imgFailed ? (
        <div
          className={`rounded-xl border border-[#D6E0D8] bg-[#E9EFEA] flex items-center justify-center p-6 text-center ${
            compact ? 'h-[230px]' : 'h-[280px] sm:h-[340px]'
          }`}
        >
          <div className="space-y-1">
            <p className="font-serif-display text-xl font-semibold text-[#0C2B20]">
              {caseItem.procedureTitle}
            </p>
            <p className="text-xs text-[#52635A]">
              {caseItem.caseCode} · {caseItem.timeframe}
            </p>
          </div>
        </div>
      ) : (
        <div className="space-y-2.5">
          <div
            ref={containerRef}
            onPointerDown={(e) => {
              isDragging.current = true;
              e.currentTarget.setPointerCapture(e.pointerId);
              updatePosition(e.clientX);
            }}
            onPointerMove={(e) => {
              if (isDragging.current) {
                updatePosition(e.clientX);
              }
            }}
            onPointerUp={(e) => {
              isDragging.current = false;
              e.currentTarget.releasePointerCapture(e.pointerId);
            }}
            className={`relative select-none touch-none rounded-xl overflow-hidden border border-[#14533C]/40 bg-[#E9EFEA] cursor-ew-resize ${
              compact ? 'h-[250px] sm:h-[280px]' : 'h-[290px] sm:h-[360px]'
            }`}
          >
            {/* AFTER Half (Right 50% of image mapped cleanly to full frame) */}
            <div className="absolute inset-0 overflow-hidden">
              <img
                src={caseItem.comparisonImageUrl}
                alt={`${caseItem.procedureTitle} After`}
                referrerPolicy="no-referrer"
                onError={() => setImgFailed(true)}
                className="w-[200%] max-w-none h-full object-cover object-right -translate-x-1/2"
              />
              <div className="absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-black/65 to-transparent pointer-events-none" />
              <span className="absolute bottom-3 right-3 text-xs font-semibold text-white pointer-events-none">
                After · {caseItem.timeframe}
              </span>
            </div>

            {/* BEFORE Half (Left 50% of image clipped by slider) */}
            <div
              className="absolute inset-0 overflow-hidden"
              style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
            >
              <img
                src={caseItem.comparisonImageUrl}
                alt={`${caseItem.procedureTitle} Before`}
                referrerPolicy="no-referrer"
                className="w-[200%] max-w-none h-full object-cover object-left"
              />
              <div className="absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-black/65 to-transparent pointer-events-none" />
              <span className="absolute bottom-3 left-3 text-xs font-semibold text-white pointer-events-none">
                Before · Baseline
              </span>
            </div>

            {/* Center Divider & Handle */}
            <div
              className="absolute top-0 bottom-0 w-0.5 bg-white shadow pointer-events-none"
              style={{ left: `${sliderPos}%` }}
            >
              <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white text-[#0C2B20] shadow-md border border-[#14533C]/40 flex items-center justify-center">
                <MoveHorizontal className="w-4 h-4" />
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-[11px] font-medium text-[#52635A] whitespace-nowrap">
              Before
            </span>
            <input
              type="range"
              min={8}
              max={92}
              value={sliderPos}
              aria-label={`Before and after comparison slider for ${caseItem.procedureTitle}`}
              onChange={(e) => setSliderPos(Number(e.target.value))}
              className="w-full accent-[#14533C] cursor-pointer"
            />
            <span className="text-[11px] font-medium text-[#14533C] whitespace-nowrap">
              After
            </span>
          </div>
        </div>
      )}
    </div>
  );
};
