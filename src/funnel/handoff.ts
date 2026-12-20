import type { AchievementKey } from "@/funnel/copy";

export const OFFER_HANDOFF_KEY = "ttp_offer";

export type OfferHandoff = {
  fromQuiz: boolean;
  completed: boolean;
  name: string;
  balance: number;
  unlocked: AchievementKey[];
};

export function saveOfferHandoff(payload: OfferHandoff) {
  try {
    sessionStorage.setItem(OFFER_HANDOFF_KEY, JSON.stringify(payload));
  } catch {
    /* ignore */
  }
}

export function readOfferHandoff(): OfferHandoff | null {
  try {
    const raw = sessionStorage.getItem(OFFER_HANDOFF_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<OfferHandoff>;
    if (!parsed || typeof parsed !== "object") return null;
    return {
      fromQuiz: Boolean(parsed.fromQuiz),
      completed: Boolean(parsed.completed ?? parsed.fromQuiz),
      name: typeof parsed.name === "string" ? parsed.name : "",
      balance: typeof parsed.balance === "number" ? parsed.balance : 0,
      unlocked: Array.isArray(parsed.unlocked) ? (parsed.unlocked as AchievementKey[]) : [],
    };
  } catch {
    return null;
  }
}
