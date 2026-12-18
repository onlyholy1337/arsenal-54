import { useMemo, useState } from 'react';
import { ArrowRight, Check, Phone } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { formatRub } from '../lib/phoneMask';
import type { BookingPrefill, VehicleClassKey } from '../types/config';

interface CostCalculatorProps {
  onOpenBooking: (prefill?: BookingPrefill) => void;
}

const MILEAGE_TIERS = [
  { id: 'up-to-60', label: 'до 60 тыс. км' },
  { id: '60-120', label: '60–120 тыс. км' },
  { id: 'over-120', label: 'более 120 тыс. км' },
];

export function CostCalculator({ onOpenBooking }: CostCalculatorProps) {
  const [vehicleClass, setVehicleClass] = useState<VehicleClassKey>('sedan');
  const [carModel, setCarModel] = useState('');
  const [mileage, setMileage] = useState(MILEAGE_TIERS[1].label);
  const [selectedIds, setSelectedIds] = useState<string[]>(['calc-oil', 'calc-susp-diag']);
  const [partsMode, setPartsMode] = useState<'service' | 'client'>('service');

  const toggleService = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const calculation = useMemo(() => {
    const classObj =
      siteConfig.vehicleClasses.find((c) => c.key === vehicleClass) ?? siteConfig.vehicleClasses[0];
    const items = siteConfig.calculatorOptions.filter((opt) => selectedIds.includes(opt.id));
    const rawLabor = items.reduce((sum, item) => sum + item.basePrice * classObj.calcMultiplier, 0);
    const hasBundleDiscount = items.length >= 3;
    const laborTotal = Math.round((rawLabor * (hasBundleDiscount ? 0.9 : 1)) / 100) * 100;
    const savedAmount = Math.round((rawLabor - laborTotal) / 100) * 100;
    const totalHours = items.reduce((sum, item) => sum + item.hours, 0);

    return {
      classLabel: classObj.shortLabel,
      items,
      hasBundleDiscount,
      savedAmount,
      laborTotal,
      totalHours: totalHours.toFixed(1),
      warrantyLabel:
        partsMode === 'service'
          ? 'Гарантия на работы и подобранные запчасти'
          : 'Гарантия на выполненные работы',
    };
  }, [vehicleClass, selectedIds, partsMode]);

  const handleBookCalculated = () => {
    const selectedTags = Array.from(new Set(calculation.items.map((item) => item.serviceTag)));
    const jobsList = calculation.items.map((i) => i.title).join(', ');
    const partsText = partsMode === 'service' ? 'запчасти сервиса' : 'свои запчасти';
    onOpenBooking({
      services: selectedTags.length > 0 ? selectedTags : ['Компьютерная диагностика'],
      carModel: carModel.trim(),
      summaryNote: `Предварительный расчёт (${calculation.classLabel}, ${mileage}, ${partsText}): ${
        jobsList || 'уточнить по телефону'
      } — от ${formatRub(calculation.laborTotal)}`,
    });
  };

  return (
    <section
      id="calculator"
      className="bg-[#0A0A0B] text-[#F7F7F8] pb-20 sm:pb-28 pt-4 sm:pt-6"
    >
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
        <div className="rounded-3xl bg-[#131316] border border-white/[0.08] p-5 sm:p-10 lg:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Left Studio Configurator Controls */}
            <div className="lg:col-span-7 min-w-0 space-y-8">
              <div className="space-y-2.5">
                <h2 className="editorial-h2 text-[#F7F7F8]">Соберите смету до визита</h2>
                <p className="text-sm sm:text-base text-[#9A9CA6] max-w-[50ch]">
                  Отметьте работы и кузов — справа сразу соберётся предварительный заказ-наряд.
                </p>
              </div>

              {/* Group 1: Vehicle */}
              <div className="space-y-3.5">
                <div className="text-sm font-semibold text-[#F7F7F8]">Ваш автомобиль</div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {siteConfig.vehicleClasses.map((vc) => {
                    const active = vc.key === vehicleClass;
                    return (
                      <button
                        key={vc.key}
                        type="button"
                        onClick={() => setVehicleClass(vc.key)}
                        className={`min-h-[44px] px-4 rounded-xl border text-sm font-medium transition-all cursor-pointer ${
                          active
                            ? 'bg-[#F7F7F8] border-[#F7F7F8] text-[#0A0A0B] font-semibold'
                            : 'bg-[#0A0A0B] border-white/10 text-[#9A9CA6] hover:text-[#F7F7F8] hover:border-white/25'
                        }`}
                      >
                        {vc.label}
                      </button>
                    );
                  })}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                  <input
                    id="calc-car-model"
                    aria-label="Марка и модель автомобиля"
                    type="text"
                    value={carModel}
                    onChange={(e) => setCarModel(e.target.value)}
                    placeholder="Марка и модель (например, Toyota Camry 2.5)"
                    className="w-full h-12 px-4 rounded-xl bg-[#0A0A0B] border border-white/12 text-sm text-[#F7F7F8] placeholder:text-[#6C6E76] focus:border-[var(--accent)] focus:outline-none"
                  />

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-1.5">
                    {MILEAGE_TIERS.map((tier) => {
                      const active = mileage === tier.label;
                      return (
                        <button
                          key={tier.id}
                          type="button"
                          onClick={() => setMileage(tier.label)}
                          className={`min-h-[44px] px-2.5 py-2 rounded-xl border text-xs font-medium transition-colors cursor-pointer ${
                            active
                              ? 'bg-[#1B1B1F] border-[var(--accent)] text-[#F7F7F8]'
                              : 'bg-[#0A0A0B] border-white/10 text-[#9A9CA6] hover:text-[#F7F7F8]'
                          }`}
                        >
                          {tier.label}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Group 2: Works */}
              <div className="space-y-3.5">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div className="text-sm font-semibold text-[#F7F7F8]">Что нужно сделать</div>
                  <div className="text-xs text-[#9A9CA6]">От 3 позиций — скидка 10% на работы</div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {siteConfig.calculatorOptions.map((opt) => {
                    const checked = selectedIds.includes(opt.id);
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        aria-pressed={checked}
                        onClick={() => toggleService(opt.id)}
                        className={`min-h-[52px] px-4 py-2.5 rounded-xl border text-left transition-all flex items-center justify-between gap-3 cursor-pointer ${
                          checked
                            ? 'bg-[#1B1B1F] border-[var(--accent)] text-[#F7F7F8]'
                            : 'bg-[#0A0A0B] border-white/10 text-[#9A9CA6] hover:border-white/25 hover:text-[#F7F7F8]'
                        }`}
                      >
                        <span className="flex items-center gap-3 min-w-0">
                          <span
                            className={`w-5 h-5 rounded-full border flex items-center justify-center shrink-0 transition-colors ${
                              checked
                                ? 'bg-[var(--accent)] border-[var(--accent)] text-[var(--accent-ink)]'
                                : 'border-white/25'
                            }`}
                          >
                            {checked && <Check className="w-3 h-3 stroke-[3]" />}
                          </span>
                          <span className="text-xs sm:text-sm font-medium leading-snug">
                            {opt.title}
                          </span>
                        </span>
                        <span className="text-xs font-medium text-[#9A9CA6] shrink-0 tabular-nums whitespace-nowrap">
                          {formatRub(opt.basePrice)}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Group 3: Parts */}
              <div className="space-y-3">
                <div className="text-sm font-semibold text-[#F7F7F8]">Запчасти и масла</div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => setPartsMode('service')}
                    className={`min-h-[54px] px-4 py-3 rounded-xl border text-left transition-all cursor-pointer ${
                      partsMode === 'service'
                        ? 'bg-[#1B1B1F] border-[var(--accent)] text-[#F7F7F8]'
                        : 'bg-[#0A0A0B] border-white/10 text-[#9A9CA6] hover:border-white/25'
                    }`}
                  >
                    <div className="text-sm font-semibold">Запчасти со склада сервиса</div>
                    <div className="text-xs text-[#9A9CA6] mt-0.5">
                      Подбор и гарантия на работы и детали
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPartsMode('client')}
                    className={`min-h-[54px] px-4 py-3 rounded-xl border text-left transition-all cursor-pointer ${
                      partsMode === 'client'
                        ? 'bg-[#1B1B1F] border-[var(--accent)] text-[#F7F7F8]'
                        : 'bg-[#0A0A0B] border-white/10 text-[#9A9CA6] hover:border-white/25'
                    }`}
                  >
                    <div className="text-sm font-semibold">Привезу свои запчасти</div>
                    <div className="text-xs text-[#9A9CA6] mt-0.5">
                      Гарантия на выполненные работы
                    </div>
                  </button>
                </div>
              </div>
            </div>

            {/* Right Signature Artifact: Crisp Paper Work-Order Sheet */}
            <div className="lg:col-span-5 min-w-0">
              <div className="rounded-2xl bg-[#F7F6F2] text-[#0E0E10] p-6 sm:p-8 shadow-2xl space-y-6">
                <div className="flex items-start justify-between gap-3 pb-4 border-b border-dashed border-black/15">
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-wider text-[#5C5E66]">
                      Предварительный заказ-наряд
                    </div>
                    <div className="text-sm font-medium text-[#0E0E10] mt-1">
                      {carModel.trim() ? `${carModel.trim()} · ` : ''}
                      {calculation.classLabel}, {mileage}
                    </div>
                  </div>
                </div>

                {calculation.items.length > 0 ? (
                  <ul className="space-y-3 min-h-[120px]">
                    {calculation.items.map((item) => {
                      const mult =
                        siteConfig.vehicleClasses.find((c) => c.key === vehicleClass)
                          ?.calcMultiplier ?? 1;
                      const itemPrice = Math.round((item.basePrice * mult) / 100) * 100;
                      return (
                        <li
                          key={item.id}
                          className="flex items-baseline justify-between gap-4 text-sm"
                        >
                          <span className="text-[#1C1D22] font-medium">{item.title}</span>
                          <span className="font-semibold text-[#0E0E10] shrink-0 tabular-nums whitespace-nowrap">
                            {formatRub(itemPrice)}
                          </span>
                        </li>
                      );
                    })}
                  </ul>
                ) : (
                  <div className="py-8 text-sm text-[#5C5E66] text-center border border-dashed border-black/15 rounded-xl px-4">
                    Выберите хотя бы одну работу слева — здесь появится расчёт.
                  </div>
                )}

                <div className="pt-5 border-t border-dashed border-black/15 space-y-4">
                  {calculation.hasBundleDiscount && calculation.savedAmount > 0 && (
                    <div className="flex items-center justify-between text-xs font-semibold text-emerald-700">
                      <span>Скидка 10% за комплекс работ</span>
                      <span className="tabular-nums whitespace-nowrap">
                        −{formatRub(calculation.savedAmount)}
                      </span>
                    </div>
                  )}

                  <div className="flex flex-wrap items-baseline justify-between gap-3">
                    <span className="text-sm font-medium text-[#5C5E66]">Итого по работам</span>
                    <span className="display-num text-3xl sm:text-4xl font-semibold text-[#0E0E10] whitespace-nowrap">
                      от {formatRub(calculation.laborTotal)}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#5C5E66] pt-1">
                    <span>
                      Время:{' '}
                      <strong className="text-[#0E0E10]">
                        {Number(calculation.totalHours) > 0
                          ? `~ ${calculation.totalHours} ч`
                          : 'по осмотру'}
                      </strong>
                    </span>
                    <span>{calculation.warrantyLabel}</span>
                  </div>
                </div>

                <div className="space-y-3 pt-1">
                  <button
                    type="button"
                    onClick={handleBookCalculated}
                    className="w-full min-h-[52px] px-6 rounded-full bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--accent-ink)] font-semibold text-sm sm:text-base flex items-center justify-center gap-2 transition-all active:scale-[0.99] cursor-pointer"
                  >
                    <span>Зафиксировать цену и записаться</span>
                    <ArrowRight className="w-4 h-4 shrink-0" />
                  </button>

                  <a
                    href={siteConfig.contacts.phoneHref}
                    className="w-full min-h-[42px] px-3 py-1.5 rounded-full text-xs sm:text-sm font-medium text-[#4B4D54] hover:text-[#0E0E10] flex items-center justify-center gap-2 text-center transition-colors"
                  >
                    <Phone className="w-3.5 h-3.5 text-[var(--accent)] shrink-0" />
                    <span>
                      Уточнить запчасти:{' '}
                      <span className="font-semibold tabular-nums whitespace-nowrap">
                        {siteConfig.contacts.phone}
                      </span>
                    </span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
