import { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { formatRub } from '../lib/phoneMask';
import type { BookingPrefill, VehicleClassKey } from '../types/config';

interface ServicePackagesProps {
  onOpenBooking: (prefill?: BookingPrefill) => void;
}

export function ServicePackages({ onOpenBooking }: ServicePackagesProps) {
  const [vehicleClass, setVehicleClass] = useState<VehicleClassKey>('sedan');
  const activeClassLabel =
    siteConfig.vehicleClasses.find((c) => c.key === vehicleClass)?.label ?? '';

  return (
    <section id="packages" className="bg-[#F4F3EF] text-[#0E0E10] py-20 sm:py-28">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-12">
          <div className="space-y-3">
            <h2 className="editorial-h2 text-[#0E0E10]">Всё нужное — в готовых пакетах</h2>
            <p className="text-base sm:text-lg text-[#5C5E66] max-w-[52ch]">
              Фиксированные ставки по работам для каждого класса кузова без доплат «по месту».
            </p>
          </div>

          <div
            className="inline-flex flex-wrap gap-1 p-1.5 rounded-full bg-[#E6E4DD] self-start lg:self-auto"
            role="radiogroup"
            aria-label="Класс автомобиля"
          >
            {siteConfig.vehicleClasses.map((vc) => {
              const active = vc.key === vehicleClass;
              return (
                <button
                  key={vc.key}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  onClick={() => setVehicleClass(vc.key)}
                  className={`min-h-[40px] px-4 sm:px-5 rounded-full text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                    active
                      ? 'bg-[#0E0E10] text-[#F7F7F8] shadow-sm'
                      : 'text-[#4B4D54] hover:text-[#0E0E10]'
                  }`}
                >
                  {vc.shortLabel}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-6 items-stretch">
          {siteConfig.packages.map((pkg) => {
            const isFeatured = Boolean(pkg.featured);
            const price = pkg.prices[vehicleClass];

            return (
              <article
                key={pkg.id}
                className={`rounded-3xl p-7 sm:p-9 flex flex-col justify-between transition-transform duration-200 hover:-translate-y-1 ${
                  isFeatured
                    ? 'bg-[#0E0E10] text-[#F7F7F8] shadow-[0_24px_60px_rgba(14,14,16,0.18)]'
                    : 'bg-white text-[#0E0E10] border border-black/[0.07] shadow-[0_8px_30px_rgba(14,14,16,0.04)]'
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="text-xl sm:text-2xl font-semibold tracking-tight">
                        {pkg.name}
                      </h3>
                      <p
                        className={`text-sm mt-1.5 ${
                          isFeatured ? 'text-[#9A9CA6]' : 'text-[#5C5E66]'
                        }`}
                      >
                        {pkg.subtitle}
                      </p>
                    </div>
                    {isFeatured && (
                      <span className="px-3 py-1 rounded-full bg-white/12 text-xs font-medium text-[#F7F7F8] shrink-0">
                        Популярное
                      </span>
                    )}
                  </div>

                  <div
                    className={`mt-7 pb-6 border-b ${
                      isFeatured ? 'border-white/12' : 'border-black/[0.08]'
                    }`}
                  >
                    <div className="flex items-baseline gap-2">
                      <span
                        className={`text-sm ${isFeatured ? 'text-[#9A9CA6]' : 'text-[#5C5E66]'}`}
                      >
                        от
                      </span>
                      <span className="display-num text-3xl sm:text-4xl font-semibold">
                        {formatRub(price)}
                      </span>
                    </div>
                    <div
                      className={`text-xs mt-2 ${
                        isFeatured ? 'text-[#9A9CA6]' : 'text-[#5C5E66]'
                      }`}
                    >
                      {pkg.duration} · гарантия {pkg.warranty}
                    </div>
                  </div>

                  <ul className="mt-6 space-y-3.5">
                    {pkg.includes.map((item) => (
                      <li key={item} className="flex items-start gap-3 text-sm leading-snug">
                        <Check
                          className={`w-4 h-4 shrink-0 mt-0.5 ${
                            isFeatured ? 'text-[var(--accent)]' : 'text-[var(--accent)]'
                          }`}
                        />
                        <span className={isFeatured ? 'text-[#E4E5EA]' : 'text-[#27282E]'}>
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 pt-2">
                  <button
                    type="button"
                    onClick={() =>
                      onOpenBooking({
                        services: [pkg.serviceTag],
                        summaryNote: `Пакет «${pkg.name}» (${activeClassLabel}) — от ${formatRub(
                          price
                        )}`,
                      })
                    }
                    className={`w-full min-h-[48px] px-5 rounded-full font-semibold text-sm inline-flex items-center justify-center gap-2 transition-all active:scale-[0.99] cursor-pointer ${
                      isFeatured
                        ? 'bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--accent-ink)]'
                        : 'bg-[#0E0E10] hover:bg-[#232429] text-[#F7F7F8]'
                    }`}
                  >
                    <span>Выбрать пакет</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
