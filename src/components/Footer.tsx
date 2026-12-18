import { siteConfig } from '../config/siteConfig';

interface FooterProps {
  onOpenPrivacy: () => void;
}

const CURRENT_YEAR = new Date().getFullYear();

export function Footer({ onOpenPrivacy }: FooterProps) {
  const primaryBranch = siteConfig.branches[0];

  return (
    <footer className="bg-[#0A0A0B] border-t border-white/[0.08] py-14 text-sm text-[#9A9CA6]">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 space-y-10">
        <div className="grid md:grid-cols-12 gap-8 pb-8 border-b border-white/[0.08]">
          <div className="md:col-span-5 space-y-3">
            <div className="inline-flex items-baseline gap-1.5">
              <span className="font-[family-name:var(--font-display)] text-xl font-bold text-[#F7F7F8]">
                {siteConfig.brand.name}
              </span>
              <span className="w-2 h-2 rounded-full bg-[var(--accent)]" />
            </div>
            <p className="text-xs text-[#7E808A] leading-relaxed max-w-[46ch]">
              {siteConfig.legal.companyName}
              {siteConfig.legal.inn ? ` · ${siteConfig.legal.inn}` : ''}
              {siteConfig.legal.ogrn ? ` · ${siteConfig.legal.ogrn}` : ''}
              <br />
              {siteConfig.legal.legalAddress}
              <br />
              {primaryBranch.hoursLabel} · {primaryBranch.paymentNote ?? 'Наличные и перевод с карты'}
            </p>
          </div>

          <div className="md:col-span-4 space-y-3">
            <div className="text-xs font-semibold text-[#F7F7F8]">Разделы</div>
            <div className="grid grid-cols-2 gap-2.5 text-sm">
              <a href="#packages" className="hover:text-[#F7F7F8] transition-colors">
                Комплексы ТО
              </a>
              <a href="#services" className="hover:text-[#F7F7F8] transition-colors">
                Прайс-лист
              </a>
              <a href="#calculator" className="hover:text-[#F7F7F8] transition-colors">
                Калькулятор
              </a>
              <a href="#cases" className="hover:text-[#F7F7F8] transition-colors">
                Примеры работ
              </a>
              <a href="#reviews" className="hover:text-[#F7F7F8] transition-colors">
                Отзывы
              </a>
              <a href="#contacts" className="hover:text-[#F7F7F8] transition-colors">
                Контакты
              </a>
            </div>
          </div>

          <div className="md:col-span-3 space-y-2.5">
            <div className="text-xs font-semibold text-[#F7F7F8]">Связь и карты</div>
            <div className="space-y-1.5">
              <div>
                <a
                  href={siteConfig.contacts.phoneHref}
                  className="font-semibold tabular-nums text-[#F7F7F8] hover:text-[var(--accent)] transition-colors"
                >
                  {siteConfig.contacts.phone}
                </a>
              </div>
              {siteConfig.contacts.secondaryPhone && siteConfig.contacts.secondaryPhoneHref && (
                <div>
                  <a
                    href={siteConfig.contacts.secondaryPhoneHref}
                    className="font-medium tabular-nums text-[#B4B6C0] hover:text-[var(--accent)] transition-colors"
                  >
                    {siteConfig.contacts.secondaryPhone}
                  </a>
                </div>
              )}
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 pt-0.5 text-xs">
                <a
                  href={siteConfig.contacts.vkUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#F7F7F8] transition-colors"
                >
                  ВКонтакте
                </a>
                <a
                  href={siteConfig.contacts.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#F7F7F8] transition-colors"
                >
                  WhatsApp
                </a>
                {siteConfig.contacts.maxUrl && (
                  <a
                    href={siteConfig.contacts.maxUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#F7F7F8] transition-colors"
                  >
                    MAX
                  </a>
                )}
                <a
                  href={primaryBranch.twoGisUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#F7F7F8] transition-colors"
                >
                  2ГИС
                </a>
              </div>
              <div className="pt-1">
                <button
                  type="button"
                  onClick={onOpenPrivacy}
                  className="text-xs underline underline-offset-4 text-[#9A9CA6] hover:text-[#F7F7F8] cursor-pointer"
                >
                  Политика конфиденциальности (152-ФЗ)
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#7E808A]">
          <div>
            © {CURRENT_YEAR} СТО «{siteConfig.brand.name}», {siteConfig.brand.city}.
            Расчёт на сайте носит предварительный характер до осмотра автомобиля в боксе.
          </div>
          <div>
            {primaryBranch.address} · {primaryBranch.hoursLabel}
          </div>
        </div>
      </div>
    </footer>
  );
}
