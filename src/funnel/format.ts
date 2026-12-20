import { CHECKOUT_CONFIG } from "@/config/checkout";

export function formatBRL(value: number): string {
  const amount = Number.isFinite(value) ? value : 0;
  return amount.toLocaleString(CHECKOUT_CONFIG.locale, {
    style: "currency",
    currency: CHECKOUT_CONFIG.currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

export function formatTodayPtBR(date = new Date()): string {
  return date.toLocaleDateString(CHECKOUT_CONFIG.locale, {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export function personalize(template: string, name: string): string {
  return template.replaceAll("[NOME]", name.trim() || "amigo");
}

export function parseMoneyInput(raw: string): number {
  const digits = raw
    .replace(/[^\d,.-]/g, "")
    .replace(/\./g, "")
    .replace(",", ".");
  const value = Number.parseFloat(digits);
  return Number.isFinite(value) ? value : 0;
}
