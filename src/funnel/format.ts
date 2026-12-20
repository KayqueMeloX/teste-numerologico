import { CHECKOUT_CONFIG } from "@/config/checkout";

/** Formata valores em reais no padrão brasileiro: R$ 7.777,00 */
export function formatBRL(value: number, fractionDigits = 2): string {
  const amount = Number.isFinite(value) ? value : 0;
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
    minimumFractionDigits: fractionDigits,
    maximumFractionDigits: fractionDigits,
  }).format(amount);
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
