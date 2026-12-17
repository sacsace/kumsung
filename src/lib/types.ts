export type Locale = "ko" | "en";

export type HistoryItem = { id?: string; date: string; detail: string };
export type PerformanceItem = {
  id?: string;
  date: string;
  detail: string;
  client: string;
  scope?: string;
  notes?: string;
  image?: string;
  attachments?: ProjectAttachment[];
};
export type ProjectAttachment = { url: string; name: string; type: "image" | "video" | "pdf" };
export type CertificateItem = { title: string; image: string };
export type GalleryItem = {
  id: string;
  title: string;
  image: string;
  caption: string;
};
export type TeamMember = {
  id?: string;
  name: string;
  role: string;
  bio: string;
  photo: string;
};

export type HeroSlide = {
  id: string;
  type: "image" | "video";
  src: string;
  label: string;
  brand: string;
  headline: string;
  subheadline: string;
  ctaLabel: string;
  ctaHref: string;
  /** default: use the banner fallback copy. custom: use this slide's own copy. */
  copyMode?: "default" | "custom";
};

export type ClientItem = {
  id: string;
  name: string;
  logo: string;
};

export type LocaleContent = {
  hero: {
    brand: string;
    headline: string;
    subheadline: string;
    ctaLabel: string;
    ctaHref: string;
    videoUrl: string;
    slides: HeroSlide[];
  };
  greeting: {
    title: string;
    body: string;
  };
  company: {
    legalName: string;
    founded: string;
    employees: string;
    businessType: string;
    businessItem: string;
    hqKorea: string;
    branchIndia: string;
    branchIndiaMapEmbed: string;
    chennaiOffice: string;
    chennaiMapEmbed: string;
    cin: string;
    pan: string;
    tan: string;
    email: string;
    phone: string;
  };
  history: HistoryItem[];
  performances: PerformanceItem[];
  clients: {
    title: string;
    lead: string;
    items: ClientItem[];
  };
  team: {
    title: string;
    lead: string;
    ceo: TeamMember;
    members: TeamMember[];
  };
  media: {
    title: string;
    lead: string;
    items: { title: string; description: string; videoUrl: string }[];
  };
  gallery: {
    title: string;
    lead: string;
    items: GalleryItem[];
  };
  affiliate: {
    name: string;
    tel: string;
    fax: string;
    email: string;
    website: string;
  };
  certificates: CertificateItem[];
  services: ServicesContent;
};

export type ServiceProductItem = {
  id: string;
  title: string;
  image: string;
  description: string;
  /** Downloadable catalog file URL (PDF, Word, image, etc.) */
  file?: string;
  /** Original file name shown on download */
  fileName?: string;
};

export type ServiceBrandItem = {
  id: string;
  slug: string;
  brand: string;
  folder: string;
  lead: string;
  products: ServiceProductItem[];
};

export type ServiceOfferingItem = {
  id: string;
  title: string;
  description: string;
};

export type ServiceCategoryLink = {
  label: string;
  slug: string;
};

export type ServiceCategoryItem = {
  id: string;
  title: string;
  description: string;
  items: ServiceCategoryLink[];
  /** Optional downloadable catalog for this category */
  file?: string;
  fileName?: string;
};

export type ServicesContent = {
  label: string;
  title: string;
  lead: string;
  offeringsLabel: string;
  offeringsTitle: string;
  offeringsLead: string;
  equipmentLabel: string;
  equipmentTitle: string;
  equipmentLead: string;
  viewDocs: string;
  ctaTitle: string;
  ctaLead: string;
  ctaButton: string;
  offerings: ServiceOfferingItem[];
  brands: ServiceBrandItem[];
  categories: ServiceCategoryItem[];
};

export type CompanyProfileFile = { url: string; name: string };

export type SiteContent = {
  ko: LocaleContent;
  en: LocaleContent;
  companyProfile?: CompanyProfileFile;
  brochureClientsMigrated?: true;
  brochureTeamMigrated?: true;
  brochureProjectsMigrated?: true;
};

/** Normalize date strings like 2022.04.30 / 2022-4-30 / 2022.4 for sorting */
const MONTH_NAME_TO_NUM: Record<string, number> = {
  jan: 1,
  january: 1,
  feb: 2,
  february: 2,
  mar: 3,
  march: 3,
  apr: 4,
  april: 4,
  may: 5,
  jun: 6,
  june: 6,
  jul: 7,
  july: 7,
  aug: 8,
  august: 8,
  sep: 9,
  sept: 9,
  september: 9,
  oct: 10,
  october: 10,
  nov: 11,
  november: 11,
  dec: 12,
  december: 12,
};

export function normalizeProjectDate(date: string): string | undefined {
  const value = date.trim();
  if (!value) return "";

  const numeric = value.match(/^(\d{4})[-./]\s*(\d{1,2})[-./]\s*(\d{1,2})\.?$/)
    ?? value.match(/^(\d{4})(\d{2})(\d{2})$/)
    ?? value.match(/^(\d{4})년\s*(\d{1,2})월\s*(\d{1,2})일$/);
  const english = value.match(/^([A-Za-z]+)\s+(\d{1,2}),?\s+(\d{4})$/);
  const year = numeric?.[1] ?? english?.[3];
  const month = numeric?.[2] ?? (english ? MONTH_NAME_TO_NUM[english[1].toLowerCase()] : undefined);
  const day = numeric?.[3] ?? english?.[2];
  if (!year || year === "0000" || !month || !day) return undefined;

  const iso = `${year}-${String(month).padStart(2, "0")}-${day.padStart(2, "0")}`;
  const parsed = new Date(`${iso}T00:00:00Z`);
  return Number.isFinite(parsed.getTime()) && parsed.toISOString().slice(0, 10) === iso ? iso : undefined;
}

export function dateSortKey(date: string): number {
  const trimmed = date.trim();

  // "Nov 30, 2022" / "November 8, 2021"
  const enDay = trimmed.match(/^([A-Za-z]+)\s+(\d{1,2}),?\s+(\d{4})$/);
  if (enDay) {
    const month = MONTH_NAME_TO_NUM[enDay[1].toLowerCase()];
    if (month) {
      return Number(enDay[3]) * 10000 + month * 100 + Number(enDay[2]);
    }
  }

  // "Aug 2022" / "November 2021"
  const enMonth = trimmed.match(/^([A-Za-z]+)\s+(\d{4})$/);
  if (enMonth) {
    const month = MONTH_NAME_TO_NUM[enMonth[1].toLowerCase()];
    if (month) {
      return Number(enMonth[2]) * 10000 + month * 100 + 1;
    }
  }

  const parts = trimmed
    .split(/[^\d]+/)
    .filter(Boolean)
    .map((part) => Number(part));

  if (!parts.length || Number.isNaN(parts[0])) return 0;

  const year = parts[0];
  const month = parts.length >= 2 ? Math.min(Math.max(parts[1], 1), 12) : 1;
  const day = parts.length >= 3 ? Math.min(Math.max(parts[2], 1), 31) : 1;

  if (year < 1000 || year > 9999) {
    // Fallback for compact digits like 20220430
    const digits = date.replace(/[^\d]/g, "");
    if (digits.length >= 8) return Number(digits.slice(0, 8));
    if (digits.length >= 6) {
      const y = digits.slice(0, 4);
      const m = digits.slice(4, 6).padStart(2, "0");
      const d = (digits.slice(6, 8) || "01").padStart(2, "0");
      return Number(`${y}${m}${d}`);
    }
    return 0;
  }

  return year * 10000 + month * 100 + day;
}

export function sortPerformances(items: PerformanceItem[], newestFirst = true): PerformanceItem[] {
  return [...items].sort((a, b) => {
    const diff = dateSortKey(a.date) - dateSortKey(b.date);
    if (diff !== 0) return newestFirst ? -diff : diff;
    return newestFirst
      ? compareStable(b.detail, a.detail)
      : compareStable(a.detail, b.detail);
  });
}

function compareStable(a: string, b: string) {
  return (a || "").localeCompare(b || "", undefined, { sensitivity: "base", numeric: true });
}
