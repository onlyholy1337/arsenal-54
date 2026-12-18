import { useEffect } from 'react';
import { X } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

interface PrivacyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function PrivacyModal({ isOpen, onClose }: PrivacyModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="privacy-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl max-h-[88vh] overflow-y-auto rounded-3xl bg-white text-[#0E0E10] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 bg-white px-6 sm:px-8 py-5 border-b border-black/[0.08] flex items-center justify-between gap-4">
          <h2
            id="privacy-modal-title"
            className="text-xl sm:text-2xl font-semibold tracking-tight text-[#0E0E10]"
          >
            Политика обработки персональных данных
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Закрыть политику конфиденциальности"
            className="w-10 h-10 rounded-full bg-[#F4F3EF] text-[#0E0E10] hover:bg-[#E7E5DE] flex items-center justify-center cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 sm:p-8 space-y-4 text-sm text-[#4B4D54] leading-relaxed">
          <p>
            Настоящая Политика составлена в соответствии с Федеральным законом № 152-ФЗ и
            определяет порядок обработки данных посетителей сайта Техцентра «
            {siteConfig.brand.name}».
          </p>

          <div>
            <h3 className="font-semibold text-[#0E0E10] mb-1">1. Оператор персональных данных</h3>
            <p>
              {siteConfig.legal.companyName}
              {siteConfig.legal.inn ? `, ${siteConfig.legal.inn}` : ''}
              {siteConfig.legal.ogrn ? `, ${siteConfig.legal.ogrn}` : ''}.
              <br />
              Адрес: {siteConfig.legal.legalAddress}. Телефон: {siteConfig.contacts.phone}.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-[#0E0E10] mb-1">2. Цели обработки</h3>
            <p>
              Имя, телефон, модель авто и VIN используются исключительно для расчёта стоимости
              ремонта, подбора деталей и записи на сервис.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-[#0E0E10] mb-1">3. Отзыв согласия</h3>
            <p>
              Данные не передаются третьим лицам. Отозвать согласие можно по телефону{' '}
              {siteConfig.contacts.phone} или через сообщение ВКонтакте.
            </p>
          </div>

          <div className="pt-2">
            <button
              type="button"
              onClick={onClose}
              className="min-h-[44px] px-6 rounded-full bg-[#0E0E10] text-white font-semibold text-sm cursor-pointer"
            >
              Понятно
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
