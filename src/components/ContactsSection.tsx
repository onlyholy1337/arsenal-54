import { useState } from 'react';
import { MapPin, MessageCircle, Navigation, Phone } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { getBranchStatus } from '../lib/phoneMask';
import type { BookingPrefill } from '../types/config';

interface ContactsSectionProps {
  onOpenBooking: (prefill?: BookingPrefill) => void;
}

export function ContactsSection({ onOpenBooking }: ContactsSectionProps) {
  const [activeBranchId, setActiveBranchId] = useState(siteConfig.branches[0].id);
  const activeBranch =
    siteConfig.branches.find((b) => b.id === activeBranchId) ?? siteConfig.branches[0];

  return (
    <section id="contacts" className="bg-[#0A0A0B] text-[#F7F7F8] py-20 sm:py-28">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 space-y-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-3">
            <h2 className="editorial-h2 text-[#F7F7F8]">Приезжайте в бокс</h2>
            <p className="text-base text-[#9A9CA6] max-w-[52ch]">
              Удобный заезд в Октябрьском районе (ж/м Восточный МЖК), парковка у бокса и честный
              осмотр автомобиля при вас.
            </p>
          </div>

          <button
            type="button"
            onClick={() => onOpenBooking({ branchId: activeBranch.id })}
            className="self-start md:self-auto min-h-[48px] px-6 rounded-full bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--accent-ink)] font-semibold text-sm cursor-pointer transition-colors"
          >
            Записаться в бокс
          </button>
        </div>

        <div className="grid lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-5 flex flex-col gap-4 relative z-10">
            {siteConfig.branches.map((branch) => {
              const isSelected = branch.id === activeBranch.id;
              const status = getBranchStatus(branch.openTime, branch.closeTime);

              return (
                <div
                  key={branch.id}
                  onClick={() => setActiveBranchId(branch.id)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setActiveBranchId(branch.id);
                    }
                  }}
                  aria-pressed={isSelected}
                  className={`rounded-2xl border p-6 sm:p-7 transition-all cursor-pointer space-y-4 ${
                    isSelected
                      ? 'bg-[#131316] border-[var(--accent)]'
                      : 'bg-[#131316]/60 border-white/[0.08] hover:border-white/25'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="text-xs font-medium text-[var(--accent)]">
                        {branch.district}
                      </div>
                      <h3 className="text-xl sm:text-2xl font-semibold text-[#F7F7F8] mt-1">
                        {branch.name}
                      </h3>
                    </div>

                    <span className="inline-flex items-center gap-1.5 text-xs text-[#E4E5EA] shrink-0 pt-1">
                      <span
                        className={`w-2 h-2 rounded-full ${
                          status.isOpen ? 'bg-emerald-400' : 'bg-amber-400'
                        }`}
                      />
                      {status.label}
                    </span>
                  </div>

                  <div className="space-y-2 text-sm">
                    <div className="flex items-start gap-2 text-[#F7F7F8] font-medium">
                      <MapPin className="w-4 h-4 text-[var(--accent)] shrink-0 mt-0.5" />
                      <span>
                        {branch.address}{' '}
                        <span className="text-[#9A9CA6] font-normal">· {branch.landmark}</span>
                      </span>
                    </div>
                    <div className="text-xs text-[#9A9CA6]">
                      {branch.hoursLabel}
                      {branch.liftsCount ? ` · ${branch.liftsCount} подъёмников` : ''}
                    </div>
                    {branch.paymentNote && (
                      <div className="text-xs text-[#B4B6C0]">{branch.paymentNote}</div>
                    )}
                    <p className="text-xs text-[#7E808A]">{branch.parkingNote}</p>
                  </div>

                  <div className="pt-2 flex flex-wrap items-center gap-2.5">
                    <a
                      href={branch.phoneHref}
                      onClick={(e) => e.stopPropagation()}
                      className="min-h-[40px] px-4 rounded-full bg-white/[0.06] hover:bg-white/[0.12] text-xs sm:text-sm font-medium tabular-nums text-[#F7F7F8] inline-flex items-center gap-2"
                    >
                      <Phone className="w-3.5 h-3.5 text-[var(--accent)]" />
                      {branch.phone}
                    </a>

                    {branch.secondaryPhone && branch.secondaryPhoneHref && (
                      <a
                        href={branch.secondaryPhoneHref}
                        onClick={(e) => e.stopPropagation()}
                        className="min-h-[40px] px-4 rounded-full bg-white/[0.06] hover:bg-white/[0.12] text-xs sm:text-sm font-medium tabular-nums text-[#F7F7F8] inline-flex items-center gap-2"
                      >
                        <Phone className="w-3.5 h-3.5 text-[var(--accent)]" />
                        {branch.secondaryPhone}
                      </a>
                    )}

                    <a
                      href={siteConfig.contacts.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="min-h-[40px] px-4 rounded-full border border-white/15 hover:border-white/35 text-xs font-medium text-[#E4E5EA] inline-flex items-center gap-1.5"
                    >
                      <MessageCircle className="w-3.5 h-3.5 text-[var(--accent)]" />
                      WhatsApp
                    </a>

                    <a
                      href={siteConfig.contacts.vkUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="min-h-[40px] px-4 rounded-full border border-white/15 hover:border-white/35 text-xs font-medium text-[#E4E5EA] inline-flex items-center gap-1.5"
                    >
                      ВКонтакте
                    </a>

                    <a
                      href={branch.twoGisUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="min-h-[40px] px-4 rounded-full border border-white/15 hover:border-white/35 text-xs font-medium text-[#E4E5EA] inline-flex items-center gap-1.5"
                    >
                      <Navigation className="w-3.5 h-3.5 text-[var(--accent)]" />
                      Маршрут в 2ГИС
                    </a>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="lg:col-span-7 min-h-[380px] rounded-2xl border border-white/[0.08] bg-[#131316] overflow-hidden relative flex flex-col justify-between">
            {activeBranch.yandexMapEmbedUrl ? (
              <iframe
                title={`Карта — ${activeBranch.name}`}
                src={activeBranch.yandexMapEmbedUrl}
                className="w-full flex-1 min-h-[320px] border-0 brightness-[0.94] contrast-[1.04]"
                loading="lazy"
              />
            ) : (
              <svg
                viewBox="0 0 700 420"
                className="w-full flex-1 min-h-[320px] object-cover"
                role="img"
                aria-label={`Схема проезда к автосервису ${activeBranch.name}: ${siteConfig.brand.city}, ${activeBranch.address}`}
              >
                <defs>
                  <pattern id="map-grid" width="35" height="35" patternUnits="userSpaceOnUse">
                    <path
                      d="M 35 0 L 0 0 0 35"
                      fill="none"
                      stroke="rgba(255,255,255,0.035)"
                      strokeWidth="1"
                    />
                  </pattern>
                </defs>
                <rect width="700" height="420" fill="#131316" />
                <rect width="700" height="420" fill="url(#map-grid)" />

                {/* District Massifs (Vostochny MZhK blocks) */}
                <rect x="250" y="95" width="90" height="62" rx="8" fill="#18191E" />
                <rect x="385" y="90" width="110" height="68" rx="8" fill="#18191E" />
                <rect x="260" y="235" width="105" height="72" rx="8" fill="#18191E" />
                <rect x="405" y="240" width="95" height="76" rx="8" fill="#18191E" />

                {/* Secondary streets */}
                <path
                  d="M 110 265 L 540 225 L 705 215"
                  fill="none"
                  stroke="rgba(255,255,255,0.06)"
                  strokeWidth="2"
                />
                <path
                  d="M 520 0 L 535 190 L 585 420"
                  fill="none"
                  stroke="rgba(255,255,255,0.07)"
                  strokeWidth="2.5"
                />

                {/* Major arterials: ul. Borisa Bogatkova, ul. Volochaevskaya, ul. Lazurnaya */}
                <path
                  d="M -10 155 Q 150 170 230 185 T 710 165"
                  fill="none"
                  stroke="rgba(255,255,255,0.12)"
                  strokeWidth="5"
                />
                <path
                  d="M 215 -10 L 228 185 L 245 430"
                  fill="none"
                  stroke="rgba(255,255,255,0.11)"
                  strokeWidth="4.5"
                />
                <path
                  d="M 228 185 Q 295 205 355 205 T 555 182"
                  fill="none"
                  stroke="var(--accent)"
                  strokeOpacity="0.45"
                  strokeWidth="3.5"
                />

                {/* Street & Area Labels */}
                <text
                  x="38"
                  y="142"
                  fill="#7E808A"
                  fontSize="10"
                  fontWeight="500"
                  fontFamily="Manrope, sans-serif"
                >
                  ул. Бориса Богаткова
                </text>
                <text
                  x="130"
                  y="85"
                  fill="#7E808A"
                  fontSize="10"
                  fontWeight="500"
                  fontFamily="Manrope, sans-serif"
                >
                  ул. Волочаевская
                </text>
                <text
                  x="275"
                  y="222"
                  fill="#B4B6C0"
                  fontSize="10.5"
                  fontWeight="600"
                  fontFamily="Manrope, sans-serif"
                >
                  ул. Лазурная
                </text>
                <text
                  x="536"
                  y="285"
                  fill="#7E808A"
                  fontSize="10"
                  fontWeight="500"
                  fontFamily="Manrope, sans-serif"
                >
                  ул. Высоцкого
                </text>
                <text
                  x="396"
                  y="128"
                  fill="#5C5E66"
                  fontSize="10.5"
                  fontWeight="600"
                  letterSpacing="0.06em"
                  fontFamily="Manrope, sans-serif"
                >
                  ВОСТОЧНЫЙ МЖК
                </text>

                {/* Metro Landmark: Zolotaya Niva */}
                <g transform="translate(28, 174)">
                  <rect
                    width="134"
                    height="26"
                    rx="13"
                    fill="#0A0A0B"
                    stroke="rgba(255,255,255,0.16)"
                  />
                  <circle cx="15" cy="13" r="6" fill="var(--accent)" />
                  <text
                    x="11.5"
                    y="16.5"
                    fill="#FFFFFF"
                    fontSize="8.5"
                    fontWeight="700"
                    fontFamily="Manrope, sans-serif"
                  >
                    М
                  </text>
                  <text
                    x="27"
                    y="16.5"
                    fill="#E4E5EA"
                    fontSize="10"
                    fontWeight="500"
                    fontFamily="Manrope, sans-serif"
                  >
                    Золотая Нива
                  </text>
                </g>

                {/* Bus Stop Landmark: Lazurnaya (160 m) */}
                <g transform="translate(274, 187)">
                  <circle cx="0" cy="0" r="4" fill="#9A9CA6" stroke="#0A0A0B" strokeWidth="1.5" />
                  <text
                    x="-28"
                    y="-10"
                    fill="#9A9CA6"
                    fontSize="9.5"
                    fontFamily="Manrope, sans-serif"
                  >
                    ост. Лазурная · 160 м
                  </text>
                </g>

                {siteConfig.branches.length > 1 && (
                  <line
                    x1={siteConfig.branches[0].svgCoords.x}
                    y1={siteConfig.branches[0].svgCoords.y}
                    x2={siteConfig.branches[1].svgCoords.x}
                    y2={siteConfig.branches[1].svgCoords.y}
                    stroke="rgba(255,255,255,0.14)"
                    strokeDasharray="6 6"
                    strokeWidth="1.5"
                  />
                )}

                {siteConfig.branches.map((branch) => {
                  const isSelected = branch.id === activeBranch.id;
                  return (
                    <g
                      key={branch.id}
                      transform={`translate(${branch.svgCoords.x}, ${branch.svgCoords.y})`}
                      onClick={() => setActiveBranchId(branch.id)}
                      className="cursor-pointer"
                    >
                      {isSelected && (
                        <circle
                          r="26"
                          fill="var(--accent-soft)"
                          stroke="var(--accent)"
                          strokeOpacity="0.5"
                          strokeWidth="1.5"
                        />
                      )}
                      <circle
                        r={isSelected ? '10' : '7.5'}
                        fill={isSelected ? 'var(--accent)' : '#24252B'}
                        stroke="#F7F7F8"
                        strokeWidth="2.5"
                      />
                      <g transform="translate(18, -21)">
                        <rect
                          width="180"
                          height="42"
                          rx="10"
                          fill="#0A0A0B"
                          stroke={isSelected ? 'var(--accent)' : 'rgba(255,255,255,0.15)'}
                        />
                        <text
                          x="12"
                          y="17"
                          fill="#F7F7F8"
                          fontSize="11.5"
                          fontWeight="600"
                          fontFamily="Manrope, sans-serif"
                        >
                          {branch.name}
                        </text>
                        <text
                          x="12"
                          y="32"
                          fill="#9A9CA6"
                          fontSize="10"
                          fontFamily="Manrope, sans-serif"
                        >
                          {branch.address}
                        </text>
                      </g>
                    </g>
                  );
                })}
              </svg>
            )}

            <div className="relative z-10 border-t border-white/[0.08] bg-[#0A0A0B]/95 px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <div className="text-xs text-[var(--accent)] font-medium">
                  {activeBranch.name} · {activeBranch.district}
                </div>
                <div className="text-sm font-medium text-[#F7F7F8] mt-0.5">
                  г. {siteConfig.brand.city}, {activeBranch.address}
                </div>
              </div>
              <div className="flex items-center gap-2">
                <a
                  href={activeBranch.yandexMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[38px] px-4 rounded-full bg-white/[0.06] hover:bg-white/[0.12] text-xs font-medium text-[#F7F7F8] inline-flex items-center"
                >
                  Яндекс Карты
                </a>
                <a
                  href={activeBranch.twoGisUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[38px] px-4 rounded-full bg-white/[0.06] hover:bg-white/[0.12] text-xs font-medium text-[#F7F7F8] inline-flex items-center"
                >
                  2ГИС
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
