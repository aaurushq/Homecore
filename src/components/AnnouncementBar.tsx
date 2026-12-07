import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';

const SLIDES = [
  {
    text: 'FESTIVE SALE LIVE',
    highlight: '🔥 BUY 2 GET 1 FREE! 🔥',
    to: '/collections/super-combos',
  },
  {
    text: 'FREE EXPRESS SHIPPING ACROSS INDIA',
    highlight: 'Use Code: HOMECORE15 for Extra 15% OFF',
    to: '/shop',
  },
  {
    text: '5 TO 10 YEAR WARRANTY',
    highlight: '100% PFOA-Free Triply & Honey Comb',
    to: '/collections/honeycomb',
  },
];

export const AnnouncementBar: React.FC = () => {
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      setIdx((prev) => (prev + 1) % SLIDES.length);
    }, 5000);
    return () => window.clearInterval(id);
  }, []);

  const current = SLIDES[idx];

  return (
    <div className="bg-[#303131] text-[#FAFAFA] text-xs font-medium">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 h-11 flex items-center justify-between gap-3">
        <span className="hidden lg:inline-block w-28" />

        <div className="flex items-center justify-center gap-3 flex-1 min-w-0">
          <button
            type="button"
            onClick={() => setIdx((prev) => (prev - 1 + SLIDES.length) % SLIDES.length)}
            className="text-white/60 hover:text-white transition p-1"
            aria-label="Previous announcement"
          >
            <ChevronLeft className="w-3.5 h-3.5" />
          </button>

          <Link
            to={current.to}
            className="inline-flex items-center gap-2 truncate hover:opacity-90 transition"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#FFDD8F] hidden md:block shrink-0" />
            <span className="truncate">
              {current.text}{' '}
              <span className="text-[#FFDDBF] font-semibold ml-1">{current.highlight}</span>
            </span>
          </Link>

          <button
            type="button"
            onClick={() => setIdx((prev) => (prev + 1) % SLIDES.length)}
            className="text-white/60 hover:text-white transition p-1"
            aria-label="Next announcement"
          >
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="hidden lg:flex items-center justify-end w-28 text-[11px] font-semibold text-white/85 whitespace-nowrap">
          🇮🇳 India (INR ₹)
        </div>
      </div>
    </div>
  );
};
