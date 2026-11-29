import type { Metadata } from "next";
import type { Locale } from "@/lib/types";

export type SeoPage =
  | "home"
  | "about"
  | "services"
  | "team"
  | "gallery"
  | "contact"
  | "clients"
  | "performance";

type SeoCopy = {
  title: string;
  description: string;
  keywords: string[];
  ogTitle: string;
  ogDescription: string;
};

const SITE_NAME = "Kumsung Engineering Private Limited";
const LEGAL_NAME = "Kumsung Engineering Private Limited";
const CONTACT_EMAIL = "admin@kumsungindia.com";

export function getSiteUrl() {
  return (process.env.NEXT_PUBLIC_SITE_URL || "https://hksc.in").replace(/\/$/, "");
}

const seo: Record<Locale, Record<SeoPage, SeoCopy>> = {
  ko: {
    home: {
      title: `${SITE_NAME} | Architecture`,
      description:
        "금성엔지니어링은 건축, 실내, 외부 공간을 설계합니다.",
      keywords: [
        "Kumsung Engineering",
        "건축 설계",
        "건축",
        "공간",
        "스튜디오",
      ],
      ogTitle: `${SITE_NAME} | Architecture`,
      ogDescription: "금성엔지니어링의 설계 서비스와 프로젝트를 확인하세요.",
    },
    about: {
      title: `회사 소개 | ${SITE_NAME}`,
      description: "대표 인사말, 회사 개요, 연혁 및 인증 안내. Kumsung Engineering Private Limited 회사 소개.",
      keywords: ["회사 소개", "대표 인사말", "연혁", "인증", "Kumsung Engineering Private Limited"],
      ogTitle: `회사 소개 | ${SITE_NAME}`,
      ogDescription: "대표 인사말과 회사 개요, 연혁을 확인하세요.",
    },
    services: {
      title: `서비스 | ${SITE_NAME}`,
      description: "건축 설계, 실내 설계, 외부 공간을 수행합니다.",
      keywords: ["서비스", "건축 설계", "실내 설계", "Kumsung Engineering Private Limited"],
      ogTitle: `서비스 | ${SITE_NAME}`,
      ogDescription: "건축 설계, 실내 설계, 외부 공간의 업무 범위입니다.",
    },
    team: {
      title: `구성원 | ${SITE_NAME}`,
      description: "Kumsung Engineering Private Limited 대표 및 팀원 소개.",
      keywords: ["팀원", "대표", "Kumsung Engineering Private Limited"],
      ogTitle: `구성원 | ${SITE_NAME}`,
      ogDescription: "금성엔지니어링의 대표와 설계팀을 소개합니다.",
    },
    gallery: {
      title: `자료실 | ${SITE_NAME}`,
      description: "도면, 현장 사진, 작업 기록을 모읍니다.",
      keywords: ["자료실", "도면", "Kumsung Engineering Private Limited"],
      ogTitle: `자료실 | ${SITE_NAME}`,
      ogDescription: "설계 도면과 현장 사진을 확인하세요.",
    },
    contact: {
      title: `프로젝트 문의 | ${SITE_NAME}`,
      description: "Kumsung Engineering Private Limited 설계 의뢰와 방문 안내.",
      keywords: ["문의", "연락처", "건축 설계", "Kumsung Engineering Private Limited"],
      ogTitle: `프로젝트 문의 | ${SITE_NAME}`,
      ogDescription: "프로젝트에 필요한 업무와 희망 일정을 알려 주세요.",
    },
    clients: {
      title: `고객사 | ${SITE_NAME}`,
      description: "Kumsung Engineering Private Limited와 함께한 주요 고객사 목록입니다.",
      keywords: ["고객사", "파트너", "Kumsung Engineering Private Limited"],
      ogTitle: `고객사 | ${SITE_NAME}`,
      ogDescription: "함께 성장해 온 주요 고객사를 확인하세요.",
    },
    performance: {
      title: `프로젝트 | ${SITE_NAME}`,
      description: "금성엔지니어링의 프로젝트와 수행 범위를 확인하세요.",
      keywords: ["작업", "건축", "주택", "Kumsung Engineering Private Limited"],
      ogTitle: `프로젝트 | ${SITE_NAME}`,
      ogDescription: "주요 수행 실적을 확인하세요.",
    },
  },
  en: {
    home: {
      title: `${SITE_NAME} | Architecture`,
      description:
        "Kumsung Engineering designs buildings, interiors, and outdoor spaces.",
      keywords: [
        "Kumsung Engineering",
        "architecture",
        "architectural design",
        "studio",
        "spatial design",
      ],
      ogTitle: `${SITE_NAME} | Architecture`,
      ogDescription: "Explore Kumsung Engineering’s design services and projects.",
    },
    about: {
      title: `About Us | ${SITE_NAME}`,
      description: "CEO message, company overview, history, and certifications of Kumsung Engineering Private Limited.",
      keywords: ["about", "CEO message", "company history", "certification", "Kumsung Engineering Private Limited"],
      ogTitle: `About Us | ${SITE_NAME}`,
      ogDescription: "Learn about our CEO message, company overview, and history.",
    },
    services: {
      title: `Services | ${SITE_NAME}`,
      description: "Architectural design, interior design, and outdoor space.",
      keywords: ["services", "architectural design", "interior design", "Kumsung Engineering Private Limited"],
      ogTitle: `Services | ${SITE_NAME}`,
      ogDescription: "The scope of architectural, interior, and outdoor work.",
    },
    team: {
      title: `Team | ${SITE_NAME}`,
      description: "Meet the director and team behind Kumsung Engineering Private Limited.",
      keywords: ["team", "director", "Kumsung Engineering Private Limited"],
      ogTitle: `Team | ${SITE_NAME}`,
      ogDescription: "Meet the director and design team.",
    },
    gallery: {
      title: `Library | ${SITE_NAME}`,
      description: "Design drawings and site photos from Kumsung Engineering.",
      keywords: ["archive", "drawings", "Kumsung Engineering Private Limited"],
      ogTitle: `Library | ${SITE_NAME}`,
      ogDescription: "Browse design drawings and site photos.",
    },
    contact: {
      title: `Project inquiry | ${SITE_NAME}`,
      description: "Commission a project or arrange a visit with Kumsung Engineering Private Limited.",
      keywords: ["contact", "inquiry", "architecture", "Kumsung Engineering Private Limited"],
      ogTitle: `Project inquiry | ${SITE_NAME}`,
      ogDescription: "Tell us about your project and the work you need.",
    },
    clients: {
      title: `Clients | ${SITE_NAME}`,
      description: "Major clients and partners of Kumsung Engineering Private Limited.",
      keywords: ["clients", "partners", "Kumsung Engineering Private Limited"],
      ogTitle: `Clients | ${SITE_NAME}`,
      ogDescription: "See the partners we have worked with.",
    },
    performance: {
      title: `Projects | ${SITE_NAME}`,
      description: "Explore Kumsung Engineering’s projects and scope of work.",
      keywords: ["projects", "architecture", "houses", "Kumsung Engineering Private Limited"],
      ogTitle: `Projects | ${SITE_NAME}`,
      ogDescription: "Browse our featured project and service records.",
    },
  },
};

function absoluteUrl(path: string) {
  const siteUrl = getSiteUrl();
  if (!path || path === "/") return siteUrl;
  return `${siteUrl}${path.startsWith("/") ? path : `/${path}`}`;
}

export function buildPageMetadata(
  page: SeoPage,
  locale: Locale,
  path = "/",
): Metadata {
  const copy = seo[locale][page];
  const url = absoluteUrl(path);
  const ogLocale = locale === "ko" ? "ko_KR" : "en_IN";
  const altLocale = locale === "ko" ? "en_IN" : "ko_KR";
  const ogImage = {
    url: absoluteUrl("/images/symbol-kumsung.png"),
    width: 1272,
    height: 1153,
    alt: SITE_NAME,
    type: "image/png",
  };

  return {
    title: copy.title,
    description: copy.description,
    keywords: copy.keywords,
    authors: [{ name: SITE_NAME }],
    creator: SITE_NAME,
    publisher: SITE_NAME,
    category: "Business",
    applicationName: SITE_NAME,
    referrer: "origin-when-cross-origin",
    formatDetection: {
      telephone: false,
      email: false,
      address: false,
    },
    alternates: {
      canonical: url,
      languages: {
        ko: url,
        en: url,
        "x-default": url,
      },
    },
    openGraph: {
      type: "website",
      locale: ogLocale,
      alternateLocale: [altLocale],
      url,
      siteName: SITE_NAME,
      title: copy.ogTitle,
      description: copy.ogDescription,
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title: copy.ogTitle,
      description: copy.ogDescription,
      images: [ogImage.url],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
    other: {
      "content-language": locale === "ko" ? "ko" : "en",
    },
  };
}

export function organizationJsonLd(locale: Locale) {
  const siteUrl = getSiteUrl();
  const description = seo[locale].home.description;

  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${siteUrl}/#organization`,
    name: SITE_NAME,
    legalName: LEGAL_NAME,
    url: siteUrl,
    logo: {
      "@type": "ImageObject",
      url: `${siteUrl}/images/symbol-kumsung.png`,
      width: 1272,
      height: 1153,
    },
    image: `${siteUrl}/images/symbol-kumsung.png`,
    description,
    email: CONTACT_EMAIL,
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "customer service",
        email: CONTACT_EMAIL,
        availableLanguage: ["en", "ko"],
        areaServed: "IN",
      },
    ],
    address: {
      "@type": "PostalAddress",
      streetAddress: "Nazarathpet",
      addressLocality: "Poonamallee",
      addressRegion: "Tamil Nadu",
      postalCode: "600056",
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 13.048873,
      longitude: 80.090135,
    },
    areaServed: {
      "@type": "Country",
      name: "India",
    },
    inLanguage: locale === "ko" ? "ko" : "en",
  };
}

export function websiteJsonLd(locale: Locale) {
  const siteUrl = getSiteUrl();
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteUrl}/#website`,
    name: SITE_NAME,
    url: siteUrl,
    inLanguage: locale === "ko" ? "ko" : "en",
    publisher: { "@id": `${siteUrl}/#organization` },
    description: seo[locale].home.description,
  };
}

/** Safe JSON-LD payload for <script> text content (no HTML injection). */
export function serializeJsonLd(data: unknown) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
