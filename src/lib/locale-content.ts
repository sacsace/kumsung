import type { ClientItem, Locale, LocaleContent, SiteContent } from "@/lib/types";

const legacyClientLabels: Partial<Record<string, string[]>> = {
  "c-1": ["주택", "House", "고객사 1"],
  "c-2": ["문화", "Culture", "고객사 2"],
  "c-3": ["업무", "Work", "고객사 3"],
};

function withoutClientPlaceholders(items: ClientItem[] = []) {
  return items.filter(({ id, name }) => !legacyClientLabels[id]?.includes(name.trim()));
}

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

function resolveProjects(primary: LocaleContent["performances"] = [], secondary: LocaleContent["performances"] = []) {
  const ids = new Set(primary.map(({ id }) => id).filter(nonBlank));
  // Once both versions exist, even an empty field belongs to its own language.
  return [...primary, ...secondary.filter(({ id }) => !id || !ids.has(id))];
}

/** Public presentation only. The CMS continues to edit and save each locale separately. */
export function resolveLocaleContent(content: SiteContent, locale: Locale): LocaleContent {
  const primary = content[locale];
  const secondary = content[locale === "ko" ? "en" : "ko"];
  const { performances: primaryProjects, ...primaryFields } = primary;
  const { performances: secondaryProjects, ...secondaryFields } = secondary;
  const resolved = {
    ...withFallback(primaryFields, secondaryFields) as Omit<LocaleContent, "performances">,
    performances: resolveProjects(primaryProjects, secondaryProjects),
  };
  if (resolved.clients) {
    resolved.clients = {
      ...resolved.clients,
      items: withFallback(
        withoutClientPlaceholders(primary.clients?.items),
        withoutClientPlaceholders(secondary.clients?.items),
      ) as ClientItem[],
    };
  }
  return resolved;
}
