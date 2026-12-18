import { Camera, CheckCheck } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

export function WorkProcess() {
  return (
    <section id="process" className="bg-[#0A0A0B] text-[#F7F7F8] py-20 sm:py-28">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left 4 Sequential Steps */}
          <div className="lg:col-span-7 space-y-10">
            <div className="space-y-3">
              <h2 className="editorial-h2 text-[#F7F7F8]">Без сюрпризов при выдаче</h2>
              <p className="text-base text-[#9A9CA6] max-w-[48ch]">
                Любую допработу сначала показываем на фото и согласуем в чате — только потом
                мастер ставит деталь.
              </p>
            </div>

            <div className="divide-y divide-white/[0.1] border-t border-b border-white/[0.1]">
              {siteConfig.processSteps.map((step) => (
                <div
                  key={step.num}
                  className="py-6 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6 items-start"
                >
                  <div className="sm:col-span-2 display-num text-2xl sm:text-3xl font-semibold text-white/25">
                    {step.num}
                  </div>
                  <div className="sm:col-span-7 space-y-1.5">
                    <h3 className="text-lg font-semibold text-[#F7F7F8]">{step.title}</h3>
                    <p className="text-sm text-[#9A9CA6] leading-relaxed">{step.description}</p>
                  </div>
                  <div className="sm:col-span-3 sm:text-right text-xs font-medium text-[var(--accent)]">
                    {step.metric}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Authentic Messenger Approval Card */}
          <div className="lg:col-span-5">
            <div className="rounded-3xl bg-[#131316] border border-white/[0.09] p-6 sm:p-8 space-y-5 shadow-2xl">
              <div className="flex items-center justify-between gap-3 pb-4 border-b border-white/[0.08]">
                <div className="flex items-center gap-3">
                  <span className="w-10 h-10 rounded-full bg-[var(--accent)] text-[var(--accent-ink)] font-semibold text-sm flex items-center justify-center shrink-0">
                    {siteConfig.brand.name.charAt(0)}
                  </span>
                  <div>
                    <div className="text-sm font-semibold text-[#F7F7F8]">
                      {siteConfig.inspectionPreview.masterTitle}
                    </div>
                    <div className="text-xs text-[#9A9CA6]">
                      {siteConfig.inspectionPreview.car}
                    </div>
                  </div>
                </div>
                <span className="text-xs text-[#9A9CA6]">
                  {siteConfig.inspectionPreview.timestamp}
                </span>
              </div>

              <div className="space-y-3">
                {siteConfig.inspectionPreview.items.map((item) => (
                  <div
                    key={item.unit}
                    className="rounded-2xl bg-[#1B1B1F] p-4 space-y-1.5"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-sm font-semibold text-[#F7F7F8]">{item.unit}</span>
                      <span className="text-sm font-semibold text-[#F7F7F8] tabular-nums shrink-0">
                        {item.priceLabel}
                      </span>
                    </div>
                    <div className="flex items-start justify-between gap-3">
                      <span className="text-xs text-[#9A9CA6] leading-relaxed">
                        {item.finding}
                      </span>
                      <span
                        className={`shrink-0 text-[11px] font-medium px-2.5 py-0.5 rounded-full ${
                          item.status === 'approved'
                            ? 'bg-emerald-500/15 text-emerald-300'
                            : item.status === 'attention'
                            ? 'bg-[var(--accent-soft)] text-[var(--accent)]'
                            : 'bg-white/10 text-[#B4B6C0]'
                        }`}
                      >
                        {item.status === 'approved'
                          ? 'Одобрено'
                          : item.status === 'attention'
                          ? 'На выбор'
                          : 'В норме'}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-2 flex items-center justify-between gap-3 text-xs text-[#9A9CA6]">
                <span className="inline-flex items-center gap-1.5">
                  <Camera className="w-3.5 h-3.5 text-[var(--accent)]" />3 фото из ремзоны
                </span>
                <span className="inline-flex items-center gap-1.5 text-[#F7F7F8] font-medium">
                  <CheckCheck className="w-4 h-4 text-emerald-400" />
                  Итого: {siteConfig.inspectionPreview.total}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
