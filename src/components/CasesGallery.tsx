import { useEffect, useState } from 'react';
import { ArrowRight, CheckCircle2, X } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { formatRub } from '../lib/phoneMask';
import type { BookingPrefill, CaseCategory, CaseStudy } from '../types/config';

interface CasesGalleryProps {
  onOpenBooking: (prefill?: BookingPrefill) => void;
}

const CASE_CATEGORIES: CaseCategory[] = [
  'Все кейсы',
  'Ходовая и тормоза',
  'Двигатель и ТО',
  'Кузов и геометрия',
  'Выхлоп и диагностика',
];

export function CasesGallery({ onOpenBooking }: CasesGalleryProps) {
  const [selectedCategory, setSelectedCategory] = useState<CaseCategory>('Все кейсы');
  const [activeCase, setActiveCase] = useState<CaseStudy | null>(null);

  const visibleCases =
    selectedCategory === 'Все кейсы'
      ? siteConfig.cases
      : siteConfig.cases.filter((c) => c.category === selectedCategory);

  useEffect(() => {
    if (!activeCase) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveCase(null);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [activeCase]);

  const handleBookFromCase = (item: CaseStudy) => {
    setActiveCase(null);
    onOpenBooking({
      services: [item.serviceTag],
      carModel: item.car,
      summaryNote: `Как в кейсе: ${item.title} (${formatRub(item.cost)})`,
    });
  };

  return (
    <section id="cases" className="bg-[#F4F3EF] text-[#0E0E10] py-20 sm:py-28">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-black/[0.08]">
          <div className="space-y-3">
            <h2 className="editorial-h2 text-[#0E0E10]">Примеры работ из ремзоны</h2>
            <p className="text-base text-[#5C5E66] max-w-[52ch]">
              Живые заказ-наряды с причиной обращения, списком деталей и итоговым чеком.
            </p>
          </div>

          <div
            className="flex flex-wrap gap-x-6 gap-y-2"
            role="tablist"
            aria-label="Фильтр кейсов"
          >
            {CASE_CATEGORIES.map((category) => {
              const active = category === selectedCategory;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category)}
                  className={`relative py-2 text-sm font-medium transition-colors cursor-pointer ${
                    active ? 'text-[#0E0E10]' : 'text-[#6C6E76] hover:text-[#0E0E10]'
                  }`}
                >
                  {category}
                  <span
                    className={`absolute left-0 right-0 bottom-0 h-[2px] transition-opacity ${
                      active ? 'bg-[#0E0E10] opacity-100' : 'opacity-0'
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-10 pt-10">
          {visibleCases.map((item) => (
            <article
              key={item.id}
              onClick={() => setActiveCase(item)}
              className="group flex flex-col justify-between cursor-pointer"
            >
              <div>
                <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-[#E5E4DE]">
                  <img
                    src={item.image}
                    alt={item.imageAlt}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>

                <div className="pt-4 space-y-1.5">
                  <div className="flex items-center justify-between gap-2 text-xs text-[#5C5E66]">
                    <span>{item.car}</span>
                    <span className="tabular-nums">{item.mileage}</span>
                  </div>

                  <h3 className="text-lg font-semibold text-[#0E0E10] leading-snug group-hover:text-[var(--accent)] transition-colors">
                    {item.title}
                  </h3>
                </div>
              </div>

              <div className="mt-4 pt-3.5 border-t border-black/[0.08] flex items-center justify-between gap-3 text-sm">
                <div className="flex items-baseline gap-2.5">
                  <span className="font-semibold text-[#0E0E10] tabular-nums">
                    {formatRub(item.cost)}
                  </span>
                  <span className="text-xs text-[#5C5E66]">· {item.duration}</span>
                </div>
                <span className="text-xs font-medium text-[#0E0E10] group-hover:text-[var(--accent)] transition-colors">
                  Подробнее →
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Bright Editorial Case Modal */}
      {activeCase && (
        <div
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-modal-title"
          onClick={() => setActiveCase(null)}
        >
          <div
            className="w-full max-w-3xl max-h-[92vh] overflow-y-auto rounded-3xl bg-white text-[#0E0E10] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/9] bg-[#E5E4DE]">
              <img
                src={activeCase.image}
                alt={activeCase.imageAlt}
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                onClick={() => setActiveCase(null)}
                aria-label="Закрыть разбор работы"
                className="absolute top-4 right-4 w-11 h-11 rounded-full bg-white/90 text-[#0E0E10] hover:bg-white shadow-lg flex items-center justify-center cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 sm:p-8 space-y-6">
              <div className="space-y-1.5">
                <div className="text-xs font-medium text-[#5C5E66]">
                  {activeCase.category} · {activeCase.car} · Пробег {activeCase.mileage}
                </div>
                <h3
                  id="case-modal-title"
                  className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#0E0E10]"
                >
                  {activeCase.title}
                </h3>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div className="rounded-2xl bg-[#F4F3EF] p-5 space-y-1.5">
                  <div className="text-xs font-semibold text-[#5C5E66]">С чем приехал клиент</div>
                  <p className="text-sm text-[#1C1D22] leading-relaxed">{activeCase.problem}</p>
                </div>

                <div className="rounded-2xl bg-[#F4F3EF] p-5 space-y-1.5">
                  <div className="text-xs font-semibold text-[#5C5E66]">Что сделали в боксе</div>
                  <p className="text-sm text-[#1C1D22] leading-relaxed">{activeCase.solution}</p>
                </div>
              </div>

              <div className="space-y-2.5">
                <div className="text-xs font-semibold text-[#5C5E66]">Использованные детали</div>
                <ul className="grid sm:grid-cols-2 gap-2">
                  {activeCase.partsReplaced.map((part) => (
                    <li
                      key={part}
                      className="flex items-start gap-2.5 text-sm text-[#1C1D22] bg-[#F4F3EF] rounded-xl px-3.5 py-2.5"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[var(--accent)] shrink-0 mt-0.5" />
                      <span>{part}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-black/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex flex-wrap items-baseline gap-5">
                  <div>
                    <div className="text-xs text-[#5C5E66]">Итого</div>
                    <div className="display-num text-2xl font-semibold text-[#0E0E10]">
                      {formatRub(activeCase.cost)}
                    </div>
                  </div>
                  <div className="text-xs text-[#5C5E66]">
                    Срок: <strong className="text-[#0E0E10]">{activeCase.duration}</strong>
                  </div>
                  <div className="text-xs text-[#5C5E66]">
                    Гарантия: <strong className="text-[#0E0E10]">{activeCase.warranty}</strong>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => handleBookFromCase(activeCase)}
                  className="min-h-[48px] px-6 rounded-full bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--accent-ink)] font-semibold text-sm inline-flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Записаться на такой же ремонт</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
