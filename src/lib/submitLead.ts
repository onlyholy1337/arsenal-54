import { siteConfig } from '../config/siteConfig';
import type { BookingSubmission } from '../types/config';

export interface LeadSubmitResult {
  ok: boolean;
  orderNumber: string;
  mode: 'webhook' | 'demo';
  errorMessage?: string;
}

function makeOrderNumber(): string {
  const num = Math.floor(1000 + Math.random() * 8999);
  return `АР-${num}`;
}

export async function submitLead(payload: BookingSubmission): Promise<LeadSubmitResult> {
  const orderNumber = makeOrderNumber();
  const webhookUrl = siteConfig.contacts.webhookUrl.trim();

  if (webhookUrl) {
    try {
      const response = await fetch(webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          orderNumber,
          brand: siteConfig.brand.name,
          createdAt: new Date().toISOString(),
          ...payload,
        }),
      });
      if (!response.ok) {
        return {
          ok: false,
          orderNumber,
          mode: 'webhook',
          errorMessage: `Сервер вернул статус ${response.status}. Попробуйте позвонить напрямую.`,
        };
      }
      return { ok: true, orderNumber, mode: 'webhook' };
    } catch {
      return {
        ok: false,
        orderNumber,
        mode: 'webhook',
        errorMessage: 'Нет соединения с сервером приёма заявок. Позвоните нам по телефону.',
      };
    }
  }

  await new Promise((resolve) => setTimeout(resolve, 420));
  return { ok: true, orderNumber, mode: 'demo' };
}
