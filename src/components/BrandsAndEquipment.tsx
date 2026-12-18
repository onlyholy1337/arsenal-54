import { siteConfig } from '../config/siteConfig';

export function BrandsAndEquipment() {
  return (
    <section className="bg-[#0A0A0B] text-[#F7F7F8] py-20 sm:py-28">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 space-y-16">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <h2 className="editorial-h2 text-[#F7F7F8] max-w-[18ch]">
            Машины, которые мы знаем до винтика
          </h2>
          <p className="text-base text-[#9A9CA6] max-w-[46ch]">
            Работаем по дилерским картам и собственным базам запчастей с европейскими,
            азиатскими и китайскими марками.
          </p>
        </div>

        {/* Clean Editorial Brand Columns (no badge soup) */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
          {siteConfig.brandGroups.map((group) => (
            <div key={group.id} className="space-y-4">
              <div className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--accent)]">
                {group.region}
              </div>
              <div className="text-lg sm:text-xl font-medium text-[#F7F7F8] leading-relaxed">
                {group.brands.join(' · ')}
              </div>
              <p className="text-sm text-[#9A9CA6] leading-relaxed">{group.note}</p>
            </div>
          ))}
        </div>

        {/* Minimalist 4-Column Equipment Strip */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 pt-6">
          {siteConfig.equipment.map((eq) => (
            <div key={eq.id} className="border-t border-white/15 pt-5 space-y-2">
              <div className="text-xs font-medium text-[var(--accent)]">{eq.spec}</div>
              <h3 className="text-base sm:text-lg font-semibold text-[#F7F7F8]">{eq.name}</h3>
              <p className="text-sm text-[#9A9CA6] leading-relaxed">{eq.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
