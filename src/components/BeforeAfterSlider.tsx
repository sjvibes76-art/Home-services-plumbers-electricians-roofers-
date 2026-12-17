import { useState, useRef } from 'react';
import { MoveHorizontal } from 'lucide-react';
import { SafeImage } from './SafeImage';

interface BeforeAfterSliderProps {
  beforeImage: string;
  afterImage: string;
  beforeLabel: string;
  afterLabel: string;
  title: string;
}

export function BeforeAfterSlider({
  beforeImage,
  afterImage,
  beforeLabel,
  afterLabel,
  title,
}: BeforeAfterSliderProps) {
  const [position, setPosition] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);

  const updatePosition = (clientX: number) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    const raw = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.max(5, Math.min(95, Math.round(raw))));
  };

  return (
    <div className="space-y-2">
      <div
        ref={containerRef}
        className="relative w-full aspect-[4/3] rounded-[10px] overflow-hidden select-none bg-[#EEF1F4] border border-gray-200"
        onPointerMove={(e) => {
          if (e.buttons === 1) updatePosition(e.clientX);
        }}
        onClick={(e) => updatePosition(e.clientX)}
      >
        <SafeImage
          src={afterImage}
          alt={`${title} — After: ${afterLabel}`}
          className="absolute inset-0 w-full h-full object-cover"
        />

        <div
          className="absolute inset-0 overflow-hidden"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        >
          <SafeImage
            src={beforeImage}
            alt={`${title} — Before: ${beforeLabel}`}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Labels */}
        <span className="absolute top-3 left-3 bg-[#1F2937]/90 text-white text-xs font-semibold px-2.5 py-1 rounded-[6px] pointer-events-none">
          Before
        </span>
        <span className="absolute top-3 right-3 bg-[#D62828]/95 text-white text-xs font-semibold px-2.5 py-1 rounded-[6px] pointer-events-none">
          After
        </span>

        {/* Divider bar & handle */}
        <div
          className="absolute top-0 bottom-0 w-0.5 bg-white shadow pointer-events-none"
          style={{ left: `${position}%` }}
        >
          <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-9 h-9 rounded-full bg-white text-[#1F2937] shadow-md border border-gray-200 flex items-center justify-center">
            <MoveHorizontal className="w-4 h-4" />
          </div>
        </div>
      </div>

      {/* Accessible range control */}
      <div className="flex items-center justify-between gap-2 text-xs text-[#6B7280] min-w-0">
        <span className="flex-1 min-w-0 truncate">{beforeLabel}</span>
        <input
          type="range"
          min={5}
          max={95}
          value={position}
          aria-label={`Before and after comparison slider for ${title}`}
          onChange={(e) => setPosition(Number(e.target.value))}
          className="w-24 sm:w-28 accent-[#D62828] cursor-pointer shrink-0"
        />
        <span className="flex-1 min-w-0 truncate text-right font-medium text-[#1F2937]">
          {afterLabel}
        </span>
      </div>
    </div>
  );
}
