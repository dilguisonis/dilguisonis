export const LANGS = ["es", "en"] as const;
export type Lang = (typeof LANGS)[number];

export const DEFAULT_LANG: Lang = "en";
export const LANG_COOKIE = "lang";
export const SITE_URL = "https://www.dilguisonis.com";

export function isLang(value: unknown): value is Lang {
  return LANGS.includes(value as Lang);
}

/** Picks Spanish or English from an Accept-Language header; anything else gets English. */
export function detectLang(header: string | null): Lang {
  let best: Lang = DEFAULT_LANG;
  let bestQuality = 0;
  for (const part of (header ?? "").split(",")) {
    const [tag, ...params] = part.trim().toLowerCase().split(";");
    const lang = tag.split("-")[0];
    const q = params.map((p) => p.trim()).find((p) => p.startsWith("q="));
    const quality = q ? Number(q.slice(2)) : 1;
    if (isLang(lang) && quality > bestQuality) {
      best = lang;
      bestQuality = quality;
    }
  }
  return best;
}
