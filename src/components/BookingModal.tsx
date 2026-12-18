import { useEffect, useState } from 'react';
import { ArrowRight, CheckCircle2, FileText, Phone, X } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { formatRuPhone, isValidRuPhone } from '../lib/phoneMask';
import { submitLead } from '../lib/submitLead';
import type { BookingPrefill } from '../types/config';

interface BookingModalProps {
  isOpen: boolean;
  prefill?: BookingPrefill;
  onClose: () => void;
  onOpenPrivacy: () => void;
}

const TIME_SLOTS = ['Сегодня', 'Завтра', 'В субботу', 'Уточнить с мастером'];

export function BookingModal({ isOpen, prefill, onClose, onOpenPrivacy }: BookingModalProps) {
  const [selectedServices, setSelectedServices] = useState<string[]>(['Диагностика ходовой']);
  const [carModel, setCarModel] = useState('');
  const [vinOrPlate, setVinOrPlate] = useState('');
  const [branchId, setBranchId] = useState(siteConfig.branches[0].id);
  const [preferredTime, setPreferredTime] = useState(TIME_SLOTS[0]);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [summaryNote, setSummaryNote] = useState('');

  const [phoneError, setPhoneError] = useState('');
  const [submitError, setSubmitError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [receipt, setReceipt] = useState<{
    orderNumber: string;
    branchName: string;
    services: string[];
  } | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    setSelectedServices(
      prefill?.services && prefill.services.length > 0
        ? prefill.services
        : ['Диагностика ходовой']
    );
    setCarModel(prefill?.carModel ?? '');
    setBranchId(prefill?.branchId ?? siteConfig.branches[0].id);
    setSummaryNote(prefill?.summaryNote ?? '');
    setPhoneError('');
    setSubmitError('');
    setReceipt(null);
  }, [isOpen, prefill]);

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const toggleService = (service: string) => {
    setSelectedServices((prev) =>
      prev.includes(service) ? prev.filter((item) => item !== service) : [...prev, service]
    );
  };

  const handlePhoneChange = (value: string) => {
    setPhone(formatRuPhone(value));
    if (phoneError) setPhoneError('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isValidRuPhone(phone)) {
      setPhoneError('Укажите номер телефона в формате +7 (XXX) XXX-XX-XX');
      return;
    }

    setSubmitting(true);
    setSubmitError('');

    const result = await submitLead({
      services: selectedServices.length > 0 ? selectedServices : ['Консультация мастера'],
      carModel: carModel.trim() || 'Не указан',
      vinOrPlate: vinOrPlate.trim(),
      branchId,
      preferredTime,
      name: name.trim() || 'Клиент',
      phone,
      summaryNote,
    });

    setSubmitting(false);

    if (!result.ok) {
      setSubmitError(result.errorMessage ?? 'Не удалось отправить заявку.');
      return;
    }

    const branchObj = siteConfig.branches.find((b) => b.id === branchId) ?? siteConfig.branches[0];
    setReceipt({
      orderNumber: result.orderNumber,
      branchName: `${branchObj.name} (${branchObj.address})`,
      services: selectedServices.length > 0 ? selectedServices : ['Консультация мастера'],
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-3 sm:p-5"
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl max-h-[94vh] overflow-y-auto rounded-3xl bg-white text-[#0E0E10] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 sm:px-8 py-5 border-b border-black/[0.08] flex items-start justify-between gap-4">
          <div>
            <div className="text-xs font-semibold text-[var(--accent)]">Запись в бокс</div>
            <h2
              id="booking-modal-title"
              className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#0E0E10] mt-0.5"
            >
              {receipt ? 'Заявка принята' : 'Подберём удобное время'}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Закрыть окно записи"
            className="w-11 h-11 rounded-full bg-[#F4F3EF] hover:bg-[#E7E5DE] text-[#0E0E10] flex items-center justify-center shrink-0 cursor-pointer transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {receipt ? (
          <div className="p-6 sm:p-8 space-y-6">
            <div className="rounded-2xl bg-[#F4F3EF] p-5 sm:p-6 space-y-4">
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 rounded-full bg-emerald-500/15 flex items-center justify-center shrink-0">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                </span>
                <div>
                  <div className="text-sm font-bold text-[#0E0E10]">
                    Заявка #{receipt.orderNumber}
                  </div>
                  <div className="text-sm text-[#5C5E66]">
                    Мастер-приёмщик перезвонит на {phone} в течение 10 минут
                  </div>
                </div>
              </div>

              <div className="pt-3 border-t border-black/[0.08] space-y-2 text-sm">
                <div className="flex justify-between gap-4">
                  <span className="text-[#5C5E66]">Адрес:</span>
                  <span className="font-medium text-[#0E0E10] text-right">{receipt.branchName}</span>
                </div>
                {carModel && (
                  <div className="flex justify-between gap-4">
                    <span className="text-[#5C5E66]">Автомобиль:</span>
                    <span className="font-medium text-[#0E0E10] text-right">{carModel}</span>
                  </div>
                )}
                <div className="flex justify-between gap-4">
                  <span className="text-[#5C5E66]">Работы:</span>
                  <span className="font-medium text-[#0E0E10] text-right">
                    {receipt.services.join(', ')}
                  </span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-[#5C5E66]">Когда:</span>
                  <span className="font-medium text-[#0E0E10] text-right">{preferredTime}</span>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="w-full min-h-[50px] rounded-full bg-[#0E0E10] hover:bg-[#232429] text-white font-semibold text-sm cursor-pointer"
            >
              Готово
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="p-6 sm:p-8 space-y-6">
            {summaryNote && (
              <div className="rounded-2xl bg-[#F4F3EF] px-4 py-3 flex items-start gap-2.5 text-xs sm:text-sm text-[#1C1D22]">
                <FileText className="w-4 h-4 text-[var(--accent)] shrink-0 mt-0.5" />
                <span>{summaryNote}</span>
              </div>
            )}

            <div className="space-y-2.5">
              <div className="text-xs font-semibold text-[#5C5E66]">Что нужно сделать</div>
              <div className="flex flex-wrap gap-2">
                {siteConfig.bookingServicesList.map((service) => {
                  const active = selectedServices.includes(service);
                  return (
                    <button
                      key={service}
                      type="button"
                      aria-pressed={active}
                      onClick={() => toggleService(service)}
                      className={`min-h-[36px] px-3.5 py-1.5 rounded-full border text-xs font-medium transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#0E0E10] border-[#0E0E10] text-white'
                          : 'bg-white border-black/15 text-[#4B4D54] hover:border-[#0E0E10] hover:text-[#0E0E10]'
                      }`}
                    >
                      {service}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-3.5">
              <div>
                <label htmlFor="modal-car" className="block text-xs font-medium text-[#5C5E66] mb-1.5">
                  Марка, модель и год
                </label>
                <input
                  id="modal-car"
                  type="text"
                  value={carModel}
                  onChange={(e) => setCarModel(e.target.value)}
                  placeholder="Например, Toyota RAV4 2019"
                  className="w-full h-11 px-4 rounded-xl bg-[#F4F3EF] border border-transparent text-sm text-[#0E0E10] placeholder:text-[#7E808A] focus:bg-white focus:border-[var(--accent)] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="modal-vin" className="block text-xs font-medium text-[#5C5E66] mb-1.5">
                  VIN или госномер (для подбора деталей)
                </label>
                <input
                  id="modal-vin"
                  type="text"
                  value={vinOrPlate}
                  onChange={(e) => setVinOrPlate(e.target.value)}
                  placeholder="Необязательно"
                  className="w-full h-11 px-4 rounded-xl bg-[#F4F3EF] border border-transparent text-sm text-[#0E0E10] placeholder:text-[#7E808A] focus:bg-white focus:border-[var(--accent)] focus:outline-none"
                />
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-3.5">
              <div>
                <div className="text-xs font-medium text-[#5C5E66] mb-1.5">
                  {siteConfig.branches.length > 1 ? 'Филиал' : 'Адрес автосервиса'}
                </div>
                {siteConfig.branches.length > 1 ? (
                  <div className="grid grid-cols-2 gap-2">
                    {siteConfig.branches.map((b) => {
                      const active = b.id === branchId;
                      return (
                        <button
                          key={b.id}
                          type="button"
                          onClick={() => setBranchId(b.id)}
                          className={`min-h-[42px] px-3 rounded-xl border text-xs font-semibold transition-colors cursor-pointer ${
                            active
                              ? 'bg-[#0E0E10] border-[#0E0E10] text-white'
                              : 'bg-[#F4F3EF] border-transparent text-[#4B4D54] hover:text-[#0E0E10]'
                          }`}
                        >
                          {b.name.replace(' филиал', '')}
                        </button>
                      );
                    })}
                  </div>
                ) : (
                  <div className="min-h-[82px] rounded-xl bg-[#F4F3EF] px-4 py-3 flex flex-col justify-center gap-0.5 text-xs">
                    <div className="font-semibold text-[#0E0E10]">
                      г. {siteConfig.brand.city}, {siteConfig.branches[0].address}
                    </div>
                    <div className="text-[#5C5E66]">{siteConfig.branches[0].district}</div>
                    <div className="text-[#5C5E66]">{siteConfig.branches[0].hoursLabel}</div>
                  </div>
                )}
              </div>

              <div>
                <div className="text-xs font-medium text-[#5C5E66] mb-1.5">Когда удобно</div>
                <div className="grid grid-cols-2 gap-2">
                  {TIME_SLOTS.map((slot) => {
                    const active = slot === preferredTime;
                    return (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => setPreferredTime(slot)}
                        className={`min-h-[38px] px-2.5 rounded-xl border text-xs font-medium transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#0E0E10] border-[#0E0E10] text-white'
                            : 'bg-[#F4F3EF] border-transparent text-[#4B4D54] hover:text-[#0E0E10]'
                        }`}
                      >
                        {slot}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-3.5">
              <div>
                <label htmlFor="modal-name" className="block text-xs font-medium text-[#5C5E66] mb-1.5">
                  Ваше имя
                </label>
                <input
                  id="modal-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Как к вам обращаться"
                  className="w-full h-11 px-4 rounded-xl bg-[#F4F3EF] border border-transparent text-sm text-[#0E0E10] placeholder:text-[#7E808A] focus:bg-white focus:border-[var(--accent)] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="modal-phone" className="block text-xs font-medium text-[#5C5E66] mb-1.5">
                  Телефон *
                </label>
                <input
                  id="modal-phone"
                  type="tel"
                  inputMode="tel"
                  value={phone}
                  onChange={(e) => handlePhoneChange(e.target.value)}
                  placeholder="+7 (999) 000-00-00"
                  aria-invalid={Boolean(phoneError)}
                  className={`w-full h-11 px-4 rounded-xl border text-sm text-[#0E0E10] placeholder:text-[#7E808A] focus:bg-white focus:outline-none tabular-nums ${
                    phoneError
                      ? 'bg-red-50 border-red-500 focus:border-red-500'
                      : 'bg-[#F4F3EF] border-transparent focus:border-[var(--accent)]'
                  }`}
                />
                {phoneError && <p className="text-xs text-red-600 mt-1.5">{phoneError}</p>}
              </div>
            </div>

            {submitError && (
              <div className="rounded-xl bg-red-50 border border-red-200 px-4 py-2.5 text-xs text-red-700">
                {submitError}
              </div>
            )}

            <div className="space-y-3 pt-1">
              <button
                type="submit"
                disabled={submitting}
                className="w-full min-h-[52px] px-6 rounded-full bg-[var(--accent)] hover:bg-[var(--accent-hover)] disabled:opacity-60 text-[var(--accent-ink)] font-semibold text-sm sm:text-base flex items-center justify-center gap-2 transition-all cursor-pointer"
              >
                <span>{submitting ? 'Отправка...' : 'Отправить заявку'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-[#5C5E66]">
                <a
                  href={siteConfig.contacts.phoneHref}
                  className="inline-flex items-center gap-1.5 text-[#0E0E10] font-medium hover:text-[var(--accent)]"
                >
                  <Phone className="w-3.5 h-3.5 text-[var(--accent)]" />
                  <span>Или позвоните: {siteConfig.contacts.phone}</span>
                </a>
                <span>
                  Нажимая кнопку, вы соглашаетесь с{' '}
                  <button
                    type="button"
                    onClick={onOpenPrivacy}
                    className="underline underline-offset-2 hover:text-[#0E0E10] cursor-pointer"
                  >
                    политикой данных
                  </button>
                </span>
              </div>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
