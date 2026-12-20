import { CHECKOUT_CONFIG } from "@/config/checkout";

function groupThousands(digits: string): string {
  return digits.replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}

/** Formata valores em euros no estilo pedido para Portugal: 7.777,00 € */
export function formatEUR(value: number, fractionDigits = 2): string {
  const amount = Number.isFinite(value) ? value : 0;
  const sign = amount < 0 ? "-" : "";
  const absolute = Math.abs(amount);
  const fixed = absolute.toFixed(fractionDigits);
  const [whole = "0", fraction] = fixed.split(".");
  const grouped = groupThousands(whole);
  const body =
    fractionDigits > 0 && fraction !== undefined ? `${grouped},${fraction}` : grouped;
  return `${sign}${body} ${CHECKOUT_CONFIG.currencySymbol}`;
}

export function formatTodayPtPT(date = new Date()): string {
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
