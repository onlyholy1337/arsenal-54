import { useState } from 'react';
import { MessageCircle, Phone, Plus } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

export function FaqSection() {
  const [openId, setOpenId] = useState<string>(siteConfig.faqs[0]?.id ?? '');

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? '' : id));
  };

  return (
    <section
      id="faq"
      className="bg-white text-[#0E0E10] py-20 sm:py-28 border-t border-black/[0.07]"
    >
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
            <div className="space-y-3">
              <h2 className="editorial-h2 text-[#0E0E10]">Частые вопросы</h2>
              <p className="text-base text-[#5C5E66] max-w-[42ch]">
                Коротко про фотоотчёты, свои запчасти, кузовные работы, сроки и оплату.
              </p>
            </div>

            <div className="rounded-2xl bg-[#F4F3EF] p-6 space-y-4">
              <div className="text-sm font-semibold text-[#0E0E10]">
                Нужно уточнить по конкретной модели или кузову?
              </div>
              <p className="text-sm text-[#5C5E66]">
                Ответим в WhatsApp или ВКонтакте, оценим объём работ по фото и сориентируем по записи.
              </p>
              <div className="flex flex-wrap gap-2.5 pt-1">
                <a
                  href={siteConfig.contacts.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[42px] px-5 rounded-full bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--accent-ink)] text-xs sm:text-sm font-semibold inline-flex items-center gap-2 transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Написать в WhatsApp</span>
                </a>
                <a
                  href={siteConfig.contacts.vkUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[42px] px-5 rounded-full border border-black/15 bg-white hover:border-[#0E0E10] text-xs sm:text-sm font-medium text-[#0E0E10] inline-flex items-center gap-2 transition-colors"
                >
                  <span>ВКонтакте</span>
                </a>
                <a
                  href={siteConfig.contacts.phoneHref}
                  className="min-h-[42px] px-5 rounded-full border border-black/15 bg-white hover:border-[#0E0E10] text-xs sm:text-sm font-medium text-[#0E0E10] inline-flex items-center gap-2 transition-colors"
                >
                  <Phone className="w-4 h-4 text-[var(--accent)]" />
                  <span>Позвонить</span>
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 divide-y divide-black/[0.09] border-t border-b border-black/[0.09]">
            {siteConfig.faqs.map((item) => {
              const isOpen = openId === item.id;
              return (
                <div key={item.id}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => toggleItem(item.id)}
                    className="w-full py-5 sm:py-6 flex items-center justify-between gap-4 text-left group cursor-pointer"
                  >
                    <span className="text-base sm:text-lg font-medium text-[#0E0E10] group-hover:text-[var(--accent)] transition-colors">
                      {item.question}
                    </span>
                    <span
                      className={`w-9 h-9 rounded-full border flex items-center justify-center shrink-0 transition-all ${
                        isOpen
                          ? 'bg-[#0E0E10] border-[#0E0E10] text-white rotate-45'
                          : 'border-black/15 text-[#0E0E10] group-hover:border-[#0E0E10]'
                      }`}
                    >
                      <Plus className="w-4 h-4" />
                    </span>
                  </button>

                  {isOpen && (
                    <div className="pb-6 pr-12 text-sm sm:text-base text-[#5C5E66] leading-relaxed">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
