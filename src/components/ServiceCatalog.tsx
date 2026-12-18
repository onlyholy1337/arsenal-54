import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { formatRub } from '../lib/phoneMask';
import type { BookingPrefill, ServiceCategory } from '../types/config';

interface ServiceCatalogProps {
  onOpenBooking: (prefill?: BookingPrefill) => void;
}

const CATEGORIES: ServiceCategory[] = [
  'Все работы',
  'Ходовая и ТО',
  'Двигатель и диагностика',
  'Кузов и стапель',
  'Выхлоп и сварка',
];

export function ServiceCatalog({ onOpenBooking }: ServiceCatalogProps) {
  const [selectedCategory, setSelectedCategory] = useState<ServiceCategory>('Все работы');

  const items =
    selectedCategory === 'Все работы'
      ? siteConfig.serviceCatalog
      : siteConfig.serviceCatalog.filter((item) => item.category === selectedCategory);

  return (
    <section
      id="services"
      className="bg-white text-[#0E0E10] py-20 sm:py-28 border-t border-black/[0.07]"
    >
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-black/[0.1]">
          <div className="space-y-3">
            <h2 className="editorial-h2 text-[#0E0E10]">Прозрачный прайс на работы</h2>
            <p className="text-base text-[#5C5E66] max-w-[54ch]">
              Базовая стоимость нормо-работ. Точную смету под ваш двигатель и запчасти назовём до
              начала ремонта.
            </p>
          </div>

          <div
            className="flex flex-wrap gap-x-6 gap-y-2"
            role="tablist"
            aria-label="Категории услуг"
          >
            {CATEGORIES.map((category) => {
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

        <div className="divide-y divide-black/[0.08]">
          {items.map((item) => (
            <div
              key={item.id}
              onClick={() =>
                onOpenBooking({
                  services: [item.serviceTag],
                  summaryNote: `${item.title} (от ${formatRub(item.priceFrom)})`,
                })
              }
              className="group py-6 grid grid-cols-1 lg:grid-cols-12 gap-3 lg:gap-8 items-center hover:bg-[#F7F6F2] px-3 sm:px-4 -mx-3 sm:-mx-4 rounded-xl transition-colors cursor-pointer"
            >
              <div className="lg:col-span-5">
                <h3 className="text-base sm:text-lg font-semibold text-[#0E0E10] group-hover:text-[var(--accent)] transition-colors">
                  {item.title}
                </h3>
                <div className="text-xs text-[#6C6E76] mt-1">{item.category}</div>
              </div>

              <div className="lg:col-span-4 text-sm text-[#5C5E66] leading-relaxed">
                {item.scope}
              </div>

              <div className="lg:col-span-3 flex items-center justify-between lg:justify-end gap-5 pt-1 lg:pt-0">
                <div className="lg:text-right">
                  <div className="text-base sm:text-lg font-semibold text-[#0E0E10] tabular-nums">
                    от {formatRub(item.priceFrom)}
                  </div>
                  <div className="text-xs text-[#6C6E76]">{item.duration}</div>
                </div>

                <button
                  type="button"
                  aria-label={`Записаться: ${item.title}`}
                  onClick={(e) => {
                    e.stopPropagation();
                    onOpenBooking({
                      services: [item.serviceTag],
                      summaryNote: `${item.title} (от ${formatRub(item.priceFrom)})`,
                    });
                  }}
                  className="w-11 h-11 rounded-full border border-black/15 group-hover:bg-[var(--accent)] group-hover:border-[var(--accent)] text-[#0E0E10] group-hover:text-[var(--accent-ink)] flex items-center justify-center transition-colors shrink-0 cursor-pointer"
                >
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
