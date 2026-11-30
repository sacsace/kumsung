import projects from "@/data/brochure-projects.json";
import type { Locale, PerformanceItem } from "@/lib/types";

export function brochureProjects(locale: Locale): PerformanceItem[] {
  return projects.map((project) => {
    const { id, date, client, siteArea, floorArea, structure, image, ongoing } = project;
    const isKorean = locale === "ko";
    const structureText = isKorean
      ? structure.replace(/\b(\d+)F\b/gi, "$1층").replace(/RCC?/gi, "철근콘크리트").replace(/steel/gi, "철골").replace(/structure/gi, "").replace(/&/g, "및").trim()
      : structure;

    return {
      id,
      date,
      detail: project[locale],
      client,
      image,
      notes: [
        siteArea && (isKorean ? `대지면적 ${siteArea}㎡` : `Site area: ${siteArea} m²`),
        floorArea && (isKorean ? `연면적 ${floorArea}㎡` : `Gross floor area: ${floorArea} m²`),
        structureText && (isKorean ? `규모 및 구조 ${structureText}` : `Scale and structure: ${structureText}`),
        ongoing && (isKorean ? "2026년 10월 브로슈어 기준 진행 중" : "In progress as of the October 2026 brochure"),
      ].filter(Boolean).join("\n"),
    };
  });
}
