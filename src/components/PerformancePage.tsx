"use client";

import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { LanguageProvider, useLanguage } from "@/components/LanguageProvider";
import { PageIntro } from "@/components/PageIntro";
import { SiteFrame } from "@/components/SiteFrame";
import { SafeSearchInput } from "@/components/SafeSearchInput";
import { ViewModeToggle } from "@/components/ViewModeToggle";
import { CertificateCover } from "@/components/CertificateCover";
import { CertificatePreview } from "@/components/CertificatePreview";
import { certificateSource } from "@/lib/certificates";
import { isSamplePerformance } from "@/lib/public-content";
import {
  dateSortKey,
  type Locale,
  type PerformanceItem,
  type SiteContent,
} from "@/lib/types";

type SortKey = "date" | "detail" | "client";
type SortDir = "asc" | "desc";

function compareText(a: string, b: string) {
  return a.localeCompare(b, undefined, { sensitivity: "base", numeric: true });
}

function sortRows(items: PerformanceItem[], key: SortKey, dir: SortDir) {
  const factor = dir === "asc" ? 1 : -1;
  return [...items].sort((a, b) => {
    if (key === "date") {
      return (dateSortKey(a.date) - dateSortKey(b.date)) * factor;
    }
    if (key === "detail") {
      return compareText(a.detail || "", b.detail || "") * factor;
    }
    return compareText(a.client || "", b.client || "") * factor;
  });
}

function SortMark({ active, dir }: { active: boolean; dir: SortDir }) {
  if (!active) {
    return <span className="ml-1 inline-block text-[var(--muted)]">↕</span>;
  }
  return <span className="ml-1 inline-block">{dir === "asc" ? "↑" : "↓"}</span>;
}

function PerformanceSections() {
  const { content, locale, t } = useLanguage();
  const projectHeading = useRef<HTMLHeadingElement>(null);
  const resultsRef = useRef<HTMLDivElement>(null);
  const openedFrom = useRef<string | null>(null);
  const restoreListFocus = useRef(false);
  const [selected, setSelected] = useState<PerformanceItem | null>(null);
  const [preview, setPreview] = useState<{ url: string; name: string } | null>(null);
  const detailsLabel = locale === "ko" ? "프로젝트 상세" : "Project details";
  const zoomLabel = locale === "ko" ? "이미지 크게 보기" : "Enlarge image";
  const [query, setQuery] = useState("");
  const [view, setView] = useState<"card" | "list">("card");
  const [sortKey, setSortKey] = useState<SortKey>("date");
  const [sortDir, setSortDir] = useState<SortDir>("desc"); // 최근일 위

  const allRows = useMemo(
    () =>
      (content.performances || []).filter(
        (row) =>
          (row.date?.trim() || row.detail?.trim() || row.client?.trim() || row.scope?.trim() || row.notes?.trim()) && !isSamplePerformance(row),
      ),
    [content.performances],
  );

  useEffect(() => {
    if (selected && projectHeading.current) {
      projectHeading.current.focus({ preventScroll: true });
      projectHeading.current.scrollIntoView({ block: "start" });
    } else if (restoreListFocus.current) {
      restoreListFocus.current = false;
      const trigger = openedFrom.current ? document.getElementById(openedFrom.current) : null;
      (trigger ?? resultsRef.current)?.focus();
    }
  }, [selected]);

  useEffect(() => {
    function openLinkedProject() {
      const project = allRows.find(({ id }) => id && window.location.hash === `#project-${encodeURIComponent(id)}`);
      setSelected(project ?? null);
    }
    function handleHashChange() {
      restoreListFocus.current = !window.location.hash;
      setPreview(null);
      openLinkedProject();
    }
    openLinkedProject();
    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, [allRows]);

  function closeProject() {
    restoreListFocus.current = true;
    if (selected?.id && window.location.hash === `#project-${encodeURIComponent(selected.id)}`) {
      if (openedFrom.current) {
        window.history.back();
        return;
      }
      window.history.replaceState(window.history.state, "", window.location.pathname + window.location.search);
    }
    setSelected(null);
    setPreview(null);
  }

  const rows = useMemo(() => {
    const q = query.trim().toLowerCase();
    const filtered = !q
      ? allRows
      : allRows.filter((row) => {
          const haystack = `${row.date} ${row.detail} ${row.client} ${row.scope || ""} ${row.notes || ""}`.toLowerCase();
          return haystack.includes(q);
        });
    return sortRows(filtered, sortKey, sortDir);
  }, [allRows, query, sortKey, sortDir]);

  function toggleSort(key: SortKey) {
    if (sortKey === key) {
      setSortDir((prev) => (prev === "asc" ? "desc" : "asc"));
      return;
    }
    setSortKey(key);
    // 일자는 기본 최신순(내림차순), 나머지 컬럼은 오름차순
    setSortDir(key === "date" ? "desc" : "asc");
  }

  const headers: { key: SortKey; label: string }[] = [
    { key: "date", label: t.table.date },
    { key: "detail", label: t.table.details },
    { key: "client", label: t.table.client },
  ];
  const cover = certificateSource(selected?.image);

  return (
    <SiteFrame>
      {selected ? (
        <section className="section bg-white">
          <div className="container">
            <section id="project-detail" aria-labelledby="project-detail-title" className="border border-[var(--line)] bg-white">
              <div className="flex items-start justify-between gap-4 px-5 py-4 sm:px-8 sm:py-6">
                <h2 id="project-detail-title" ref={projectHeading} tabIndex={-1} className="scroll-mt-24 text-lg font-semibold outline-none sm:text-2xl">
                  {selected.detail || selected.client || t.performanceTitle}
                </h2>
                <button type="button" className="min-h-11 shrink-0 px-2 text-sm underline underline-offset-4" onClick={closeProject}>
                  <span aria-hidden="true">← </span>{locale === "ko" ? "뒤로가기" : "Back to projects"}
                </button>
              </div>
              {cover && (
                <button
                  type="button"
                  aria-haspopup="dialog"
                  aria-label={zoomLabel}
                  onClick={() => setPreview({ url: cover, name: selected.detail || selected.client || t.performanceTitle })}
                  className="block w-full cursor-zoom-in focus-visible:outline-2 focus-visible:outline-offset-2"
                >
                  <Image src={cover} alt="" width={1200} height={800} unoptimized className="max-h-[55dvh] w-full bg-[#f6f6f4] object-contain" />
                </button>
              )}
              <div className="space-y-4 px-5 py-5 sm:px-8">
                <dl className="space-y-3">
                  {[[t.table.client, selected.client], [t.table.date, selected.date], [t.performanceScope, selected.scope]].map(([label, value]) => value?.trim() && (
                    <div key={label} className="grid grid-cols-[minmax(5rem,auto)_1fr] gap-x-4 border-b border-[var(--line)] pb-2">
                      <dt className="font-semibold">{label}</dt>
                      <dd className="whitespace-pre-line">{value}</dd>
                    </div>
                  ))}
                </dl>
                {selected.notes && <p className="whitespace-pre-line text-[var(--muted)]">{selected.notes}</p>}
                {!!selected.attachments?.length && (
                  <section aria-labelledby="project-attachments-title" className="space-y-3">
                    <h3 id="project-attachments-title" className="font-semibold">{locale === "ko" ? "프로젝트 자료" : "Project media"}</h3>
                    <ul className="grid gap-4 sm:grid-cols-2">
                      {selected.attachments.map((item) => {
                        const url = certificateSource(item.url);
                        if (!url) return null;
                        return (
                          <li key={url} className="min-w-0">
                            {item.type === "image" ? (
                              <button type="button" aria-haspopup="dialog" aria-label={`${zoomLabel} · ${item.name}`} onClick={() => setPreview(item)} className="block w-full cursor-zoom-in focus-visible:outline-2 focus-visible:outline-offset-2">
                                <Image src={url} alt="" width={800} height={600} unoptimized className="aspect-[4/3] w-full bg-[#f6f6f4] object-contain" />
                              </button>
                            ) : item.type === "video" ? (
                              <video src={url} controls preload="metadata" playsInline aria-label={item.name} className="aspect-video w-full bg-black" />
                            ) : (
                              <button type="button" aria-haspopup="dialog" onClick={() => setPreview(item)} className="grid w-full gap-2 text-left hover:underline">
                                <CertificateCover src={url} className="aspect-[4/3] w-full" />
                                <span className="break-words text-sm">{item.name}</span>
                              </button>
                            )}
                          </li>
                        );
                      })}
                    </ul>
                  </section>
                )}
              </div>
            </section>
          </div>
        </section>
      ) : (
        <>
          <PageIntro
            eyebrow={t.performanceLabel}
            title={t.performanceTitle}
            lead={t.performanceLead}
          />
          <section className="section bg-white">
            <div className="container">
              <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-sm text-[var(--muted)]">
                  {query.trim()
                    ? t.performanceResultCount(rows.length, allRows.length)
                    : t.performanceTotalCount(allRows.length)}
                </p>
                <div className="flex flex-wrap items-center gap-3 sm:justify-end">
                <label className="block w-full max-w-md text-sm sm:w-auto">
                  <span className="sr-only">{t.performanceSearch}</span>
                  <SafeSearchInput
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder={t.performanceSearchPlaceholder}
                    aria-label={t.performanceSearch}
                    className="w-full border border-[var(--line)] bg-[#f8fafb] px-3 py-2.5 text-sm outline-none focus:border-[var(--navy)] focus:bg-white"
                  />
                </label>
                {allRows.length > 0 && <ViewModeToggle value={view} onChange={setView} listLabel={t.galleryViewList} cardLabel={t.galleryViewCard} />}
                </div>
              </div>

              {allRows.length === 0 ? (
                <div className="border border-[var(--line)] bg-[var(--bg)] p-6 sm:p-9">
                  <p className="font-display text-xl font-semibold">{t.performanceEmpty}</p>
                  <p className="mt-2 max-w-xl text-[var(--muted)]">{t.performanceEmptyHelp}</p>
                  <Link href="/contact#inquiry" className="btn btn-primary mt-5">{t.nav.clients}</Link>
                </div>
              ) : rows.length === 0 ? (
                <p className="text-[var(--muted)]">{t.performanceNoResults}</p>
              ) : (
                <>
                <div className="mb-2 flex flex-wrap gap-2 text-xs text-[var(--muted)]">
                  {headers.map((header) => (
                    <button
                      key={header.key}
                      type="button"
                      onClick={() => toggleSort(header.key)}
                      className="inline-flex items-center border border-[var(--line)] bg-white px-2.5 py-1.5 hover:text-[var(--ink)]"
                    >
                      {header.label}
                      <SortMark active={sortKey === header.key} dir={sortDir} />
                    </button>
                  ))}
                </div>
                <div ref={resultsRef} tabIndex={-1} aria-label={t.performanceTitle} className={view === "card" ? "grid gap-4 sm:grid-cols-2 xl:grid-cols-3" : "grid gap-3"}>
                  {rows.map((row, i) => (
                    <article
                      key={row.id || `${row.date}-${row.client}-${i}`}
                      id={row.id ? `project-${row.id}` : undefined}
                      className={`group relative min-w-0 border-t border-[var(--line)] bg-white ${view === "list" && row.image ? "sm:grid sm:grid-cols-[12rem_minmax(0,1fr)]" : ""}`}
                    >
                      {row.image?.trim() && (
                        <div className="relative aspect-[16/10] overflow-hidden bg-[#f6f6f4]">
                          <Image src={row.image} alt={row.detail || row.client} fill unoptimized className="object-cover" />
                        </div>
                      )}
                      <div className="p-4 sm:p-5">
                        <h2 className="font-display text-base leading-snug font-semibold break-words">
                          {row.detail || row.client || t.performanceTitle}
                        </h2>
                        {(row.date || (row.detail && row.client)) && (
                          <p className="mt-2 text-sm text-[var(--muted)]">
                            {[row.detail && row.client, row.date].filter(Boolean).join(" · ")}
                          </p>
                        )}
                        <button
                          type="button"
                          id={`project-result-${i}`}
                          aria-label={`${row.detail || row.client || t.performanceTitle} · ${detailsLabel}`}
                          className="mt-3 text-sm font-semibold text-[var(--signal)] after:absolute after:inset-0 after:content-[''] group-hover:underline group-focus-within:underline"
                          onClick={(event) => {
                            openedFrom.current = event.currentTarget.id;
                            if (row.id) {
                              window.history.pushState(window.history.state, "", `#project-${encodeURIComponent(row.id)}`);
                            }
                            setSelected(row);
                          }}
                        >
                          {detailsLabel}
                        </button>
                      </div>
                    </article>
                  ))}
                </div>
                </>
              )}
            </div>
          </section>
        </>
      )}
      {preview && (
        <CertificatePreview src={preview.url} title={preview.name} locale={locale} onClose={() => setPreview(null)} />
      )}
    </SiteFrame>
  );
}

export function PerformancePage({
  content,
  initialLocale,
}: {
  content: SiteContent;
  initialLocale?: Locale;
}) {
  return (
    <LanguageProvider siteContent={content} initialLocale={initialLocale}>
      <PerformanceSections />
    </LanguageProvider>
  );
}
