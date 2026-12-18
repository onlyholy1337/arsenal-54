export function extractRuDigits(input: string): string {
  const digits = input.replace(/\D/g, '');
  if (!digits) return '';
  if (digits.startsWith('8') && digits.length >= 1) {
    return '7' + digits.slice(1, 11);
  }
  if (digits.startsWith('7')) {
    return digits.slice(0, 11);
  }
  return ('7' + digits).slice(0, 11);
}

export function formatRuPhone(input: string): string {
  const d = extractRuDigits(input);
  if (!d) return '';

  const p = d.slice(1);
  let out = '+7';
  if (p.length > 0) out += ' (' + p.slice(0, 3);
  if (p.length >= 3) out += ')';
  if (p.length > 3) out += ' ' + p.slice(3, 6);
  if (p.length > 6) out += '-' + p.slice(6, 8);
  if (p.length > 8) out += '-' + p.slice(8, 10);
  return out;
}

export function isValidRuPhone(input: string): boolean {
  const d = extractRuDigits(input);
  return d.length === 11 && d.startsWith('7');
}

function parseMinutes(hhmm: string): number {
  const [h, m] = hhmm.split(':').map(Number);
  return (h || 0) * 60 + (m || 0);
}

export function getBranchStatus(
  openTime: string,
  closeTime: string,
  closedDays: number[] = [0],
  timezoneOffsetHours: number = 7,
  now: Date = new Date()
): { isOpen: boolean; label: string } {
  const tzNow = new Date(now.getTime() + timezoneOffsetHours * 3600_000);
  const day = tzNow.getUTCDay();
  const current = tzNow.getUTCHours() * 60 + tzNow.getUTCMinutes();
  const open = parseMinutes(openTime);
  const close = parseMinutes(closeTime);

  if (closedDays.includes(day)) {
    return { isOpen: false, label: `Выходной · откроемся в Пн ${openTime}` };
  }

  if (current >= open && current < close) {
    return { isOpen: true, label: `Открыто до ${closeTime}` };
  }

  if (current < open) {
    return { isOpen: false, label: `Откроемся в ${openTime}` };
  }

  const nextDay = (day + 1) % 7;
  if (closedDays.includes(nextDay)) {
    return { isOpen: false, label: `Откроемся в Пн ${openTime}` };
  }

  return { isOpen: false, label: `Откроемся завтра в ${openTime}` };
}

export function formatRub(amount: number): string {
  return new Intl.NumberFormat('ru-RU').format(Math.round(amount)) + ' ₽';
}
