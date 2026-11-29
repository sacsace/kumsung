"use client";

import { ArchitectureModel, type ArchitectureView } from "./ArchitectureModel";
import Link from "next/link";
import Image from "next/image";
import { useRef, useState, type CSSProperties } from "react";
import { LanguageProvider, useLanguage } from "@/components/LanguageProvider";
import { SiteFrame } from "@/components/SiteFrame";
import { isSamplePerformance } from "@/lib/public-content";
import { sortPerformances, type SiteContent } from "@/lib/types";
import styles from "./HomePage.module.css";

const processViews: ArchitectureView[] = ["model", "plan", "elevation"];

const copy = {
  ko: {
    title: ["건축과", "공간 설계."],
    discipline: "건축 · 인테리어 · 외부 공간",
    approach: "설계 접근",
    links: "도시에서 둘러보기",
    explore: "자세히 보기",
    drawing: "도시 공간 개념도",
    model: "설계 모형 보기",
    instructions: "도시 속 지점을 선택해 설계와 작업을 둘러보세요.",
    process: "설계 진행 과정",
    steps: [
      ["요구와 현장 파악", "공간의 용도, 대지 조건, 필요한 업무와 일정을 확인합니다."],
      ["배치와 동선 검토", "공간의 관계와 이동 경로를 살펴보고 배치와 평면의 방향을 정합니다."],
      ["재료와 도면 구체화", "합의한 범위에 따라 재료와 세부 마감, 필요한 도면을 정리합니다."],
    ],
    details: ["Kumsung의 설계 접근과 작업 방식을 소개합니다.", "건축, 인테리어, 외부 공간 설계 서비스를 살펴보세요.", "공간의 요구에서 출발한 프로젝트를 만나보세요.", "구상 중인 공간과 필요한 작업을 알려주세요."],
  },
  en: {
    title: ["Architecture", "& spatial design."],
    discipline: "Architecture · Interiors · External spaces",
    approach: "Design approach",
    links: "Explore the city",
    explore: "Explore",
    drawing: "Concept illustration of an urban block",
    model: "Explore the design model",
    instructions: "Select a point in the city to explore our work.",
    process: "The design process",
    steps: [
      ["Understand the brief and site", "We review how the space will be used, site conditions, the work you need, and your timeline."],
      ["Study layout and circulation", "We look at how spaces connect and how people move between them to develop the layout and floor plans."],
      ["Develop materials and drawings", "We refine materials, finishes, and drawings according to the agreed scope."],
    ],
    details: ["Learn how Kumsung approaches design and works with clients.", "Explore our services across architecture, interiors and outdoor spaces.", "See projects shaped by the people and activities they serve.", "Tell us about the space you have in mind and what you need."],
  },
};

function HomeSections() {
  const { content, locale, t } = useLanguage();
  const labels = copy[locale];
  const rows = sortPerformances(content.performances || [], true).filter(
    (row) => (row.detail?.trim() || row.date?.trim() || row.client?.trim()) && !isSamplePerformance(row),
  );
  const greeting = content.greeting?.body?.split(/\n+/).map((line) => line.trim()).filter(Boolean) ?? [];
  const statement = greeting[1] || greeting[0] || t.studioStatement;
  const [current, setCurrent] = useState(0);
  const [drawingView, setDrawingView] = useState<ArchitectureView>("model");
  const drawingPanel = useRef<HTMLDivElement>(null);
  const destinations = [
    { href: "/about", label: t.nav.about, x: 26, y: 57 },
    { href: "/services", label: t.nav.services, x: 43, y: 46 },
    { href: "/performance", label: t.nav.performance, x: 86, y: 30 },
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
            {content.hero?.subheadline?.trim() && <p>{content.hero.subheadline}</p>}
            <Link href="/about" className={styles.textLink}>{t.nav.about} <span aria-hidden>↗</span></Link>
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
          <Link href="/contact#inquiry" className={styles.textLink}>{t.nav.clients} <span aria-hidden>↗</span></Link>
        </section>

        {rows.length > 0 && (
          <section className={styles.projects} aria-labelledby="selected-projects">
            <div className={styles.projectsHeader}>
              <h2 id="selected-projects">{t.nav.performance}</h2>
              <Link href="/performance" className={styles.textLink}>{t.viewProjects} <span aria-hidden>↗</span></Link>
            </div>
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
