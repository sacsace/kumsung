import type { Locale, LocaleContent, SiteContent } from "@/lib/types";

function isRecord(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

function nonBlank(value: unknown): value is string {
  return typeof value === "string" && Boolean(value.trim());
}

function sameItem(primary: unknown, secondary: unknown) {
  if (!isRecord(primary) || !isRecord(secondary)) return primary === secondary;
  if (nonBlank(primary.id) && nonBlank(secondary.id) && primary.id === secondary.id) return true;
  return ["slug", "image", "photo", "videoUrl"].some(
    (key) => nonBlank(primary[key]) && primary[key] === secondary[key],
  );
}

function withFallback(primary: unknown, secondary: unknown): unknown {
  if (primary == null || (typeof primary === "string" && !primary.trim())) return secondary ?? primary;

  if (Array.isArray(primary) && Array.isArray(secondary)) {
    const matched = new Set<number>();
    const localized = primary.map((item) => {
      const index = secondary.findIndex((candidate, i) => !matched.has(i) && sameItem(item, candidate));
      if (index < 0) return item;
      matched.add(index);
      return withFallback(item, secondary[index]);
    });
    return [...localized, ...secondary.filter((_, i) => !matched.has(i))];
  }

  if (isRecord(primary) && isRecord(secondary)) {
    return Object.fromEntries(
      [...new Set([...Object.keys(primary), ...Object.keys(secondary)])].map(
        (key) => [key, withFallback(primary[key], secondary[key])],
      ),
    );
  }

  return primary;
}

/** Public presentation only. The CMS continues to edit and save each locale separately. */
export function resolveLocaleContent(content: SiteContent, locale: Locale): LocaleContent {
  return withFallback(content[locale], content[locale === "ko" ? "en" : "ko"]) as LocaleContent;
}
