import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { getBranchStatus } from '../lib/phoneMask';

interface NavbarProps {
  onOpenBooking: () => void;
}

const NAV_LINKS = [
  { href: '#packages', label: 'Комплексы' },
  { href: '#services', label: 'Услуги' },
  { href: '#calculator', label: 'Калькулятор' },
  { href: '#cases', label: 'Работы' },
  { href: '#contacts', label: 'Контакты' },
];

export function Navbar({ onOpenBooking }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const primaryBranch = siteConfig.branches[0];
  const branchStatus = getBranchStatus(primaryBranch.openTime, primaryBranch.closeTime);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-colors duration-300 ${
        scrolled || mobileOpen
          ? 'bg-[#0A0A0B]/90 backdrop-blur-xl border-b border-white/[0.08]'
          : 'bg-gradient-to-b from-[#0A0A0B]/85 to-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 h-20 flex items-center justify-between gap-6">
        <a
          href="#top"
          onClick={() => setMobileOpen(false)}
          className="inline-flex items-baseline gap-1.5 shrink-0 group"
          aria-label={`${siteConfig.brand.name} — на главную`}
        >
          <span className="font-[family-name:var(--font-display)] text-lg sm:text-xl font-bold tracking-tight text-[#F7F7F8]">
            {siteConfig.brand.name}
          </span>
          <span className="w-2 h-2 rounded-full bg-[var(--accent)] transition-transform group-hover:scale-125" />
        </a>

        <nav className="hidden lg:flex items-center gap-8" aria-label="Навигация">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[#B4B6C0] hover:text-[#F7F7F8] transition-colors whitespace-nowrap"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 sm:gap-5 shrink-0">
          <div className="hidden xl:flex items-center gap-2 text-xs text-[#9A9CA6]">
            <span
              className={`w-1.5 h-1.5 rounded-full ${
                branchStatus.isOpen ? 'bg-emerald-400' : 'bg-amber-400'
              }`}
              aria-hidden="true"
            />
            <span className="whitespace-nowrap">{branchStatus.label}</span>
          </div>

          <a
            href={siteConfig.contacts.phoneHref}
            className="hidden md:inline-block text-sm font-semibold tabular-nums text-[#F7F7F8] hover:text-[var(--accent)] transition-colors whitespace-nowrap"
          >
            {siteConfig.contacts.phone}
          </a>

          <button
            type="button"
            onClick={onOpenBooking}
            className="h-10 px-5 rounded-full bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--accent-ink)] font-semibold text-sm transition-all active:scale-[0.98] cursor-pointer whitespace-nowrap"
          >
            Записаться
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Закрыть меню' : 'Открыть меню'}
            aria-expanded={mobileOpen}
            className="lg:hidden min-w-[44px] min-h-[44px] rounded-full border border-white/15 bg-white/[0.04] flex items-center justify-center text-[#F7F7F8]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden border-t border-white/10 bg-[#0A0A0B] px-5 py-6 space-y-5">
          <div className="flex items-center justify-between text-xs text-[#9A9CA6]">
            <span className="inline-flex items-center gap-2">
              <span
                className={`w-1.5 h-1.5 rounded-full ${
                  branchStatus.isOpen ? 'bg-emerald-400' : 'bg-amber-400'
                }`}
              />
              {branchStatus.label}
            </span>
            <span>{siteConfig.brand.city}</span>
          </div>

          <nav className="grid grid-cols-1 gap-1" aria-label="Мобильное меню">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="min-h-[46px] flex items-center text-base font-medium text-[#F7F7F8] border-b border-white/[0.08]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <a
            href={siteConfig.contacts.phoneHref}
            className="min-h-[48px] w-full rounded-full border border-white/15 flex items-center justify-center text-sm font-semibold tabular-nums text-[#F7F7F8]"
          >
            {siteConfig.contacts.phone}
          </a>
        </div>
      )}
    </header>
  );
}
