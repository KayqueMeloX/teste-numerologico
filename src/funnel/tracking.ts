export const TRACKING_KEYS = [
  "utm_source",
  "utm_campaign",
  "utm_medium",
  "utm_content",
  "utm_term",
  "src",
  "sck",
  "fbclid",
  "gclid",
  "ttclid",
  "xcod",
] as const;

export type TrackingKey = (typeof TRACKING_KEYS)[number];
export type TrackingParams = Partial<Record<TrackingKey, string>>;

const STORE_KEY = "ttp_tracking";

function canUseDom(): boolean {
  return typeof window !== "undefined";
}

function readStore(): TrackingParams {
  if (!canUseDom()) return {};
  try {
    const raw = window.localStorage.getItem(STORE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as TrackingParams;
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch {
    return {};
  }
}

function writeStore(params: TrackingParams) {
  if (!canUseDom()) return;
  try {
    window.localStorage.setItem(STORE_KEY, JSON.stringify(params));
  } catch {
    /* ignore quota / private mode */
  }
}

export function captureTrackingFromUrl(
  search = canUseDom() ? window.location.search : "",
): TrackingParams {
  const saved = readStore();
  const query = new URLSearchParams(search.startsWith("?") ? search.slice(1) : search);
  let dirty = false;

  for (const key of TRACKING_KEYS) {
    const value = query.get(key);
    if (value && saved[key] !== value) {
      saved[key] = value;
      dirty = true;
    }
  }

  if (dirty) writeStore(saved);
  return saved;
}

export function getTrackingParams(): TrackingParams {
  return readStore();
}

export function trackingQueryString(search = canUseDom() ? window.location.search : ""): string {
  const merged: TrackingParams = { ...readStore() };
  const query = new URLSearchParams(search.startsWith("?") ? search.slice(1) : search);
  for (const key of TRACKING_KEYS) {
    const value = query.get(key);
    if (value) merged[key] = value;
  }

  const parts: string[] = [];
  for (const key of TRACKING_KEYS) {
    const value = merged[key];
    if (value) parts.push(`${encodeURIComponent(key)}=${encodeURIComponent(value)}`);
  }
  return parts.join("&");
}

export function withTracking(url: string): string {
  if (!url) return url;
  const saved = captureTrackingFromUrl();
  let existing: URLSearchParams | null = null;
  try {
    existing = new URLSearchParams(url.split("?")[1] || "");
  } catch {
    existing = null;
  }

  const parts: string[] = [];
  for (const key of TRACKING_KEYS) {
    const value = saved[key];
    if (!value) continue;
    if (existing?.get(key)) continue;
    parts.push(`${encodeURIComponent(key)}=${encodeURIComponent(value)}`);
  }

  if (!parts.length) return url;
  return `${url}${url.includes("?") ? "&" : "?"}${parts.join("&")}`;
}

export function appendTrackingToPath(path: string): string {
  const qs = trackingQueryString();
  if (!qs) return path;
  return `${path}${path.includes("?") ? "&" : "?"}${qs}`;
}
