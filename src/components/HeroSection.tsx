import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import type { BookingPrefill } from '../types/config';

interface HeroSectionProps {
  onOpenBooking: (prefill?: BookingPrefill) => void;
}

export function HeroSection({ onOpenBooking }: HeroSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = siteConfig.heroSystems[activeIndex];

  return (
    <section
      id="top"
      className="relative min-h-[100svh] lg:min-h-[820px] lg:max-h-[960px] flex flex-col justify-between pt-24 sm:pt-28 pb-7 sm:pb-10 overflow-hidden bg-[#0A0A0B]"
    >
      {/* Studio Backdrop Word + Photography Layer */}
      <div className="absolute inset-0 pointer-events-none select-none overflow-hidden">
        <div
          aria-hidden="true"
          className="hidden md:block absolute top-[14%] right-[3%] font-[family-name:var(--font-display)] font-bold uppercase tracking-tight leading-none text-white/[0.045] text-[clamp(4.5rem,11.5vw,10.5rem)] whitespace-nowrap transition-opacity duration-500"
        >
          {current.backdropWord}
        </div>

        {siteConfig.heroSystems.map((sys, idx) => (
          <img
            key={sys.id}
            src={sys.image}
            alt={sys.imageAlt}
            loading={idx === 0 ? 'eager' : 'lazy'}
            className={`absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-500 ${
              idx === activeIndex ? 'opacity-100' : 'opacity-0'
            }`}
          />
        ))}

        {/* Clean Directional Scrim: protects left editorial copy, leaves right studio car clear */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0A0A0B] via-[#0A0A0B]/82 lg:via-[#0A0A0B]/68 via-45% to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0B] via-transparent to-[#0A0A0B]/50" />
      </div>

      {/* Main Editorial Thesis */}
      <div className="relative z-10 max-w-[1360px] w-full mx-auto px-5 sm:px-8 flex-1 flex items-center py-8 lg:py-12">
        <div className="w-full relative">
          <div className="max-w-[580px] space-y-6 sm:space-y-7">
            <h1 className="editorial-h1 text-[#F7F7F8]">{current.headline}</h1>

            <p className="text-base sm:text-lg text-[#B8BAC4] max-w-[46ch] leading-relaxed">
              {current.subheadline}
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-2">
              <button
                type="button"
                onClick={() =>
                  onOpenBooking({
                    services: [current.serviceTag],
                    summaryNote: `${current.tabLabel} — ${current.hotspotMeta}`,
                  })
                }
                className="group min-h-[52px] px-7 rounded-full bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--accent-ink)] font-semibold text-sm sm:text-base inline-flex items-center justify-center gap-2.5 transition-all active:scale-[0.99] cursor-pointer"
              >
                <span>Записаться на сервис</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </button>

              <a
                href="#calculator"
                className="min-h-[52px] px-7 rounded-full border border-white/20 bg-white/[0.04] hover:bg-white/[0.09] hover:border-white/40 text-[#F7F7F8] font-medium text-sm sm:text-base inline-flex items-center justify-center transition-colors"
              >
                Рассчитать стоимость
              </a>
            </div>
          </div>

          {/* Minimalist Studio Hotspot Pill on Desktop Car */}
          <button
            type="button"
            onClick={() =>
              onOpenBooking({
                services: [current.serviceTag],
                summaryNote: `${current.hotspotTitle} (${current.hotspotMeta})`,
              })
            }
            style={{ top: current.hotspotPos.top, right: current.hotspotPos.right }}
            className="hidden lg:flex absolute items-center gap-3 group cursor-pointer text-left"
          >
            <span className="relative flex h-3.5 w-3.5 shrink-0">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--accent)] opacity-60" />
              <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-[#F7F7F8] ring-4 ring-black/40" />
            </span>
            <span className="w-7 h-px bg-white/35 group-hover:w-10 transition-all" />
            <span className="rounded-2xl bg-black/55 backdrop-blur-xl border border-white/15 group-hover:border-white/35 px-4 py-2.5 shadow-2xl transition-colors">
              <span className="block text-xs font-semibold text-[#F7F7F8]">
                {current.hotspotTitle}
              </span>
              <span className="block text-xs text-[#B4B6C0] mt-0.5 tabular-nums">
                {current.hotspotMeta}
              </span>
            </span>
          </button>
        </div>
      </div>

      {/* Bottom Minimal Interactive Strip */}
      <div className="relative z-10 max-w-[1360px] w-full mx-auto px-5 sm:px-8">
        <div className="border-t border-white/12 pt-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div
            className="flex flex-wrap items-center gap-x-6 gap-y-2"
            role="tablist"
            aria-label="Основные направления сервиса"
          >
            {siteConfig.heroSystems.map((sys, idx) => {
              const active = idx === activeIndex;
              return (
                <button
                  key={sys.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveIndex(idx)}
                  className={`relative py-2 text-sm sm:text-base font-medium transition-colors cursor-pointer ${
                    active ? 'text-[#F7F7F8]' : 'text-[#848794] hover:text-[#D5D7DF]'
                  }`}
                >
                  {sys.tabLabel}
                  <span
                    className={`absolute left-0 right-0 -bottom-0.5 h-[2px] rounded-full transition-opacity ${
                      active ? 'bg-[var(--accent)] opacity-100' : 'opacity-0'
                    }`}
                  />
                </button>
              );
            })}
          </div>

          <div className="text-xs sm:text-sm text-[#9A9CA6]">{siteConfig.heroProofLine}</div>
        </div>
      </div>
    </section>
  );
}
