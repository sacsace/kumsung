"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, type CSSProperties } from "react";
import { LanguageProvider, useLanguage } from "@/components/LanguageProvider";
import { SiteFrame } from "@/components/SiteFrame";
import type { Locale, PerformanceItem, SiteContent } from "@/lib/types";
import { sortPerformances } from "@/lib/types";
import { siteNav } from "@/lib/ui";
import styles from "./HomePage.module.css";

const titles = { ko: "건축과 공간 설계", en: "Architecture & spatial design" };

const menuPositions = {
  "/about": { x: 66.5, y: 12.5, labelY: 9, edge: "right", area: [[48, 12.9], [57.9, 11.8], [58, 8.9], [69.2, 6.9], [82, 13.1], [81.9, 15.2], [62.7, 19], [54.6, 15.1], [44, 17.2], [43, 16.1]] },
  "/services": { x: 33, y: 32, labelY: 25, edge: "left", area: [[12.6, 30], [40.9, 24.7], [41.4, 28], [46.5, 28.3], [54.2, 31.5], [54.1, 34.3], [26.7, 39.4], [12.6, 32.3]] },
  "/performance": { x: 70.5, y: 37, labelY: 31, edge: "right", area: [[56.8, 32.5], [71.8, 30.2], [85.6, 38.2], [85.5, 39.6], [65.5, 43.5], [54.4, 38.4]] },
  "/team": { x: 33, y: 45.5, labelY: 42, edge: "left", area: [[13.7, 42.3], [47.1, 37.7], [53.5, 43.1], [53.4, 46.5], [25.5, 51.9], [13.7, 45.6]] },
  "/gallery": { x: 67, y: 64.5, labelY: 68, edge: "right", area: [[47.5, 64.1], [61.8, 61], [62.5, 58.7], [76.3, 57.1], [86.1, 62.3], [86.1, 66.2], [52.8, 72.3], [47.5, 68.6]] },
  "/contact#inquiry": { x: 45.5, y: 83, labelY: 76, edge: "left", area: [[14.2, 81.4], [45.5, 77.6], [63.9, 74.4], [73.8, 78], [73.7, 81.3], [27.4, 90.3], [14.1, 85.6]] },
} as const;

const directoryImage = "/images/cohousing-navigation-clean.png";

const featuredGroups = [
  { sectionId: "home-industrial", ko: "산업시설", en: "Industrial projects", ids: ["30b", "28a", "19a", "14a", "32a", "16b"] },
  { sectionId: "home-commercial", ko: "상업·업무시설", en: "Commercial and workplace projects", ids: ["35a", "27a", "25b"] },
];

function ProjectGallery({ id, title, projects, showFullDate = false }: {
  id: string;
  title: string;
  projects: PerformanceItem[];
  showFullDate?: boolean;
}) {
  if (projects.length === 0) return null;

  return (
    <section className={styles.projectGallery} aria-labelledby={id}>
      <h2 id={id}>{title}</h2>
      <ul className={styles.galleryGrid} role="list">
        {projects.map((project, index) => {
          const date = showFullDate
            ? project.date
            : project.date?.match(/\b(?:19|20)\d{2}\b/)?.[0] || project.date;
          const meta = [project.detail && project.client, date].filter(Boolean);
          const href = project.id ? "/performance#project-" + encodeURIComponent(project.id) : "/performance";
          return (
            <li key={project.id || project.date + "-" + index}>
              <Link href={href} className={styles.galleryCard}>
                {project.image?.trim() && (
                  <div className={styles.galleryImage}>
                    <Image src={project.image} alt="" fill unoptimized />
                  </div>
                )}
                <h3>{project.detail || project.client}</h3>
                {meta.length > 0 && <p>{meta.join(" · ")}</p>}
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

function HomeSections() {
  const { content, locale, t } = useLanguage();
  const [motionPaused, setMotionPaused] = useState(false);
  const recentProjects = sortPerformances(content.performances).slice(0, 3);
  const published = new Map(content.performances.map((project) => [project.id, project]));

  return (
    <SiteFrame>
      <div className={styles.home}>
        <section className={styles.hero} aria-labelledby="home-title">
          <div className={styles.intro}>
            <h1 id="home-title">{titles[locale]}</h1>
            <p>{content.hero?.subheadline?.trim() || t.studioStatement}</p>
            <Link href="/about#profile" className={styles.textLink}>{locale === "ko" ? "회사 프로필" : "Company profile"}</Link>
          </div>

          <div className={styles.directoryStage}>
            <nav className={styles.directory} data-motion-paused={motionPaused} aria-label={locale === "ko" ? "건축 도면 메뉴" : "Architectural drawing navigation"}>
              <Image
                className={styles.directoryArt}
                src={directoryImage}
                alt="Capitol Hill Urban Cohousing — Schemata Workshop"
                width={1009}
                height={1558}
                unoptimized
                preload
              />
              <svg className={styles.directoryLeaders} viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
                {Object.entries(menuPositions).map(([href, { x, y, labelY, edge }]) => {
                  const elbow = edge === "left" ? 21 : 82;
                  const endpoint = edge === "left" ? 2 : 98;
                  return (
                    <g key={href}>
                      <path d={`M ${x} ${y} H ${elbow} L ${elbow + (edge === "left" ? -7 : 7)} ${labelY} H ${endpoint}`} vectorEffect="non-scaling-stroke" />
                      <ellipse cx={x} cy={y} rx="0.48" ry="0.31" />
                    </g>
                  );
                })}
              </svg>
              {siteNav(locale).map(({ href, label }, index) => {
                const { labelY, edge, area } = menuPositions[href];
                const position = { [edge]: "2%", top: `${labelY}%` };
                const outline = `polygon(${area.map(([x, y]) => `${x}% ${y}%`).join(", ")})`;
                return (
                  <div className={styles.directorySpot} key={href} style={{ "--directory-delay": `${index * 1.65}s` } as CSSProperties}>
                    <div className={styles.directoryLift} aria-hidden="true">
                      <div style={{ clipPath: outline, backgroundImage: `url(${directoryImage})` }} />
                    </div>
                    <div className={styles.directoryHitArea} aria-hidden="true" style={{ clipPath: outline }} />
                    <Link href={href} className={styles.directoryLink} data-edge={edge} style={position}>
                      <span>{label}</span>
                    </Link>
                  </div>
                );
              })}
              <button
                type="button"
                className={styles.directoryMotion}
                onClick={() => setMotionPaused((paused) => !paused)}
                aria-label={motionPaused
                  ? (locale === "ko" ? "도면 애니메이션 재생" : "Play drawing animation")
                  : (locale === "ko" ? "도면 애니메이션 일시 정지" : "Pause drawing animation")}
              >
                <span aria-hidden="true">{motionPaused ? "▶" : "Ⅱ"}</span>
              </button>
            </nav>
          </div>
        </section>

        <div id="home-projects">
          <ProjectGallery
            id="home-featured"
            title={locale === "ko" ? "최근 프로젝트" : "Recent work"}
            projects={recentProjects}
            showFullDate
          />
          {featuredGroups.map((group) => {
            const projects = group.ids.flatMap((id) => {
              const project = published.get(`brochure-${id}`);
              return project ? [project] : [];
            });
            return <ProjectGallery key={group.sectionId} id={group.sectionId} title={group[locale]} projects={projects} />;
          })}
          <div className={styles.galleryMore}>
            <Link className={styles.textLink} href="/performance">{locale === "ko" ? "전체 프로젝트 보기" : "View all projects"}</Link>
          </div>
        </div>
      </div>
    </SiteFrame>
  );
}

export function HomePage({ content, initialLocale }: { content: SiteContent; initialLocale?: Locale }) {
  return (
    <LanguageProvider siteContent={content} initialLocale={initialLocale}>
      <HomeSections />
    </LanguageProvider>
  );
}
