"use client";

import { ArchitectureModel, type ArchitectureView } from "./ArchitectureModel";
import Link from "next/link";
import Image from "next/image";
import { useRef, useState, type CSSProperties } from "react";
import { LanguageProvider, useLanguage } from "@/components/LanguageProvider";
import { SiteFrame } from "@/components/SiteFrame";
import { ClientList } from "@/components/ClientList";
import { isSamplePerformance } from "@/lib/public-content";
import { sortPerformances, type SiteContent } from "@/lib/types";
import styles from "./HomePage.module.css";

const processViews: ArchitectureView[] = ["model", "plan", "elevation"];

const copy = {
  ko: {
    title: ["건축과", "공간 설계"],
    discipline: "건축 · 인테리어 · 외부 공간",
    approach: "설계 방식",
    approachNotes: [
      "누가 공간을 어떻게 쓰는지 먼저 살핍니다.\n대지의 진입 방향과 채광, 주변 환경을 검토해 공간의 크기와 배치를 정합니다.",
      "평면과 입면을 함께 보며 동선, 시야, 실내외 공간의 연결을 조정합니다.\n설계 범위에 따라 재료와 마감을 검토하고, 주요 결정을 도면에 반영합니다.",
      "공장 설계에서는 생산 설비와 물류 흐름에 맞춰 작업 공간과 차량 동선을 계획합니다.\n인허가 지원이 필요하면 첫 상담에서 절차와 준비할 자료를 함께 검토합니다.",
    ],
    links: "도시에서 둘러보기",
    explore: "자세히 보기",
    drawing: "도시 공간 개념도",
    model: "설계 모형 보기",
    instructions: "도시 속 지점을 선택해 설계와 작업을 둘러보세요.",
    process: "설계 진행 과정",
    steps: [
      ["요구와 현장 파악", "공간의 용도와 일정, 대지 조건을 확인합니다. 기존 건물을 다루는 경우에는 유지할 부분과 개선이 필요한 부분을 함께 살핍니다."],
      ["배치와 동선 검토", "출입구와 주요 공간의 위치를 정하고, 이용자와 운영 인력이 이동하는 경로를 평면에서 검토합니다."],
      ["재료와 도면 구체화", "입면에서는 개구부와 외장재의 관계를 살피고, 실내는 공간의 쓰임에 맞춰 마감을 검토합니다. 결정 사항은 필요한 도면에 반영합니다."],
    ],
    projectsIntro: "프로젝트별로 어떤 공간을 계획했고 금성엔지니어링이 어떤 업무를 맡았는지 확인할 수 있습니다.",
    indiaTitle: "인도 현장에 맞춘 건축 설계",
    indiaNotes: [
      "첸나이에서는 햇빛이 드는 방향과 바람길, 우기 배수를 함께 살핍니다.\n깊은 처마와 지붕이 있는 출입구로 햇빛과 비를 피할 공간을 마련합니다.",
      "주택과 업무시설은 채광과 환기를 고려해 창과 중정의 위치를 정합니다.\n공장은 작업자와 물류 차량의 동선을 나누고, 하역 공간의 차양과 배수, 설비 점검 공간을 계획합니다.",
    ],
    consultationTitle: "설계 상담은 이렇게 시작합니다",
    clientsTitle: "주요 고객사",
    consultationIntro: "신축, 기존 건물 개선, 공장 신설이나 증설을 계획하고 있다면 현장 위치와 만들고 싶은 공간, 희망 일정을 알려 주세요.\n초기 구상 단계라면 현재 정해진 내용을 바탕으로 먼저 검토할 사항과 필요한 설계 범위를 함께 정리합니다.",
    details: ["금성엔지니어링의 회사 개요와 설계 방식을 소개합니다.", "건축·공장 설계부터 실내·외부 공간 설계와 인허가 지원까지 살펴보세요.", "프로젝트별 도면, 현장 사진, 수행 범위를 확인하세요.", "계획 중인 공간과 필요한 설계 업무를 알려 주세요."],
  },
  en: {
    title: ["Architecture", "& spatial design"],
    discipline: "Architecture · Interiors · Outdoor spaces",
    approach: "Design approach",
    approachNotes: [
      "We start by asking who will use the space and what they need to do there. Site access, daylight, and the surroundings guide the size and layout of each space.",
      "We review plans and elevations together to refine circulation, views, and indoor–outdoor connections. We also review materials and finishes and record key decisions in the drawings.",
      "Factory layouts start with the production equipment and the flow of goods. If the project needs permit support, we discuss the process and documents at the first consultation.",
    ],
    links: "Explore the city",
    explore: "Explore",
    drawing: "Concept illustration of an urban block",
    model: "Explore the design model",
    instructions: "Select a point in the city to explore our work.",
    process: "The design process",
    steps: [
      ["Understand the brief and site", "We review the intended use, timeline, and site conditions. For an existing building, we identify what can stay and what needs improvement."],
      ["Study layout and circulation", "We locate entrances and key spaces, then use the floor plan to check how visitors and staff will move through the building."],
      ["Develop materials and drawings", "We study how openings and exterior materials work together in elevation and choose interior finishes to suit each space. We record those decisions in the drawings."],
    ],
    projectsIntro: "Explore the spaces we helped plan and see what Kumsung Engineering was responsible for on each project.",
    indiaTitle: "Designing for sites in India",
    indiaNotes: [
      "In Chennai, we look at sun exposure, airflow, and drainage during the monsoon. Deep roof overhangs and covered entrances provide shade and shelter from the rain.",
      "In homes and workplaces, windows and courtyards help bring in daylight and fresh air. In factories, we separate walking routes from vehicle access and plan for covered loading, drainage, and equipment maintenance.",
    ],
    consultationTitle: "Start a design conversation",
    clientsTitle: "Selected clients",
    consultationIntro: "Planning a new building, renovation, or factory expansion?\nTell us about your site, the space you need, and your target schedule.\nIf you’re still shaping the brief, we’ll help you decide what to review first.",
    details: ["Learn about Kumsung Engineering and how we design.", "Explore building and factory design, interiors, outdoor spaces, and permit support.", "Browse project drawings, site photos, and scopes of work.", "Tell us about the space you’re planning and the design work you need."],
  },
};

function HomeSections() {
  const { content, locale, t } = useLanguage();
  const labels = copy[locale];
  const rows = sortPerformances(content.performances || [], true).filter(
    (row) => (row.detail?.trim() || row.date?.trim() || row.client?.trim()) && !isSamplePerformance(row),
  );
  const greeting = content.greeting?.body?.split(/\n+/).map((line) => line.trim()).filter(Boolean) ?? [];
  const statement = content.hero?.subheadline?.trim() || greeting[1] || greeting[0] || t.studioStatement;
  const [current, setCurrent] = useState(0);
  const [drawingView, setDrawingView] = useState<ArchitectureView>("model");
  const drawingPanel = useRef<HTMLDivElement>(null);
  const destinations = [
    { href: "/about", label: t.nav.about, x: 26, y: 57 },
    { href: "/services", label: t.nav.services, x: 43, y: 46 },
    { href: "/performance", label: t.nav.performance, x: 86, y: 40 },
    { href: "/contact#inquiry", label: t.nav.clients, x: 70, y: 67 },
  ];
  const selected = destinations[current];

  return (
    <SiteFrame>
      <div className={styles.sheet}>
        <section className={styles.cityExperience} aria-labelledby="architecture-title">
          <div className={styles.cityStage}>
            <div className={styles.cityOverlay}>
              <div className={styles.cityTitle}>
                <p className={styles.discipline}>{labels.discipline}</p>
                <h1 id="architecture-title">{labels.title[0]}{" "}<span>{labels.title[1]}</span></h1>
                <p className={styles.cityHeadline}>{content.hero?.headline?.trim() || t.heroDiscipline}</p>
                <p className={styles.cityInstruction}>{labels.instructions}</p>
              </div>
              <div id="city-destination" className={styles.destinationDetails}>
                <div aria-live="polite">
                  <h2>{selected.label}</h2>
                  <p>{labels.details[current]}</p>
                </div>
                <Link href={selected.href} aria-label={`${selected.label} · ${labels.explore}`}>
                  {labels.explore} <span aria-hidden>↗</span>
                </Link>
              </div>
            </div>
            <div className={styles.cityArt}>
              <Image src="/images/kumsung-city-study.webp" alt={labels.drawing} width={1536} height={1024} preload sizes="(min-width: 1280px) 1050px, (min-width: 768px) 80vw, 100vw" />
              {destinations.map((destination, index) => (
                <button
                  className={styles.hotspot}
                  key={destination.href}
                  type="button"
                  style={{ "--pin-x": `${destination.x}%`, "--pin-y": `${destination.y}%` } as CSSProperties}
                  aria-label={destination.label}
                  aria-controls="city-destination"
                  aria-pressed={current === index}
                  data-label-side={destination.x > 55 ? "left" : "right"}
                  onClick={() => setCurrent(index)}
                >
                  {index + 1}
                  <span className={styles.hotspotLabel} aria-hidden>{destination.label}</span>
                </button>
              ))}
            </div>
            <div className={styles.cityCaption}>
              <span>{labels.drawing}</span>
              <a href="#design-model">{labels.model} <span aria-hidden>↓</span></a>
            </div>
          </div>
          <div className={styles.cityPanel}>
            <div className={styles.destinations} role="group" aria-label={labels.links}>
              {destinations.map((destination, index) => (
                <button key={destination.href} type="button" aria-controls="city-destination" aria-pressed={current === index} onClick={() => setCurrent(index)}>
                  <span aria-hidden>{String(index + 1).padStart(2, "0")}</span> {destination.label}
                </button>
              ))}
            </div>
          </div>
        </section>

        <section className={styles.approach} aria-labelledby="design-approach">
          <div className={styles.approachCopy}>
            <h2 id="design-approach">{labels.approach}</h2>
            <p>{statement}</p>
            {labels.approachNotes.map((paragraph) => <p key={paragraph} className="whitespace-pre-line">{paragraph}</p>)}
            <div className="flex flex-wrap gap-x-5">
              <Link href="/about" className={styles.textLink}>{t.nav.about} <span aria-hidden>↗</span></Link>
              <Link href="/services" className={styles.textLink}>{t.nav.services} <span aria-hidden>↗</span></Link>
            </div>
          </div>
        </section>

        <section className={styles.approach} aria-labelledby="indian-architecture">
          <div className={styles.approachCopy}>
            <h2 id="indian-architecture">{labels.indiaTitle}</h2>
            {labels.indiaNotes.map((paragraph) => <p key={paragraph} className="whitespace-pre-line">{paragraph}</p>)}
          </div>
        </section>

        <section className={styles.process} aria-labelledby="design-process">
          <h2 id="design-process">{labels.process}</h2>
          <ol>
            {labels.steps.map(([title, description], index) => (
              <li key={title}>
                <h3>
                  <button
                    type="button"
                    aria-controls="design-model"
                    aria-pressed={drawingView === processViews[index]}
                    onClick={() => {
                      setDrawingView(processViews[index]);
                      const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
                      drawingPanel.current?.scrollIntoView({ block: "nearest", behavior: reducedMotion ? "instant" : "smooth" });
                    }}
                  >
                    <span aria-hidden>{String(index + 1).padStart(2, "0")}</span>
                    {title}
                  </button>
                </h3>
                <p>{description}</p>
              </li>
            ))}
          </ol>
          <div id="design-model" className={styles.modelSection} ref={drawingPanel}>
            <ArchitectureModel locale={locale} view={drawingView} onViewChange={setDrawingView} />
          </div>
        </section>

        {rows.length > 0 && (
          <section className={styles.projects} aria-labelledby="selected-projects">
            <div className={styles.projectsHeader}>
              <h2 id="selected-projects">{t.nav.performance}</h2>
              <Link href="/performance" className={styles.textLink}>{t.viewProjects} <span aria-hidden>↗</span></Link>
            </div>
            <p className="mt-3 max-w-prose text-[var(--muted)]">{labels.projectsIntro}</p>
            <ul>
              {rows.slice(0, 3).map((row, index) => (
                <li key={row.id || `${row.detail}-${index}`}>
                  <span>{row.date}</span>
                  <strong>{row.detail || row.client}</strong>
                  {row.detail && row.client && <span>{row.client}</span>}
                </li>
              ))}
            </ul>
          </section>
        )}

        <section className={styles.approach} aria-labelledby="design-consultation">
          <div className={styles.approachCopy}>
            <h2 id="design-consultation">{labels.consultationTitle}</h2>
            <p className={styles.sectionIntro}>{labels.consultationIntro}</p>
            <Link href="/contact#inquiry" className={styles.textLink}>{t.nav.clients} <span aria-hidden>↗</span></Link>
          </div>
        </section>

        <section className={styles.approach} aria-labelledby="home-clients">
          <div className={styles.approachCopy}>
            <h2 id="home-clients">{labels.clientsTitle}</h2>
            <p className={styles.sectionIntro}>{content.clients?.lead?.trim() || t.clientsLead}</p>
            <ClientList limit={5} />
            <Link href="/about#clients" className={`${styles.textLink} mt-3`}>
              {t.viewMoreClients} <span aria-hidden>↗</span>
            </Link>
          </div>
        </section>

      </div>
    </SiteFrame>
  );
}

export function HomePage({ content, initialLocale }: { content: SiteContent; initialLocale?: "ko" | "en" }) {
  return (
    <LanguageProvider siteContent={content} initialLocale={initialLocale}>
      <HomeSections />
    </LanguageProvider>
  );
}
