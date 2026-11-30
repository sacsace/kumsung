"use client";

import Image from "next/image";
import { useState } from "react";
import { LanguageProvider, useLanguage } from "@/components/LanguageProvider";
import { PageIntro } from "@/components/PageIntro";
import { SiteFrame } from "@/components/SiteFrame";
import { ClientList } from "@/components/ClientList";
import { CertificatePreview } from "@/components/CertificatePreview";
import { CertificateCover } from "@/components/CertificateCover";
import { SafeSearchInput } from "@/components/SafeSearchInput";
import { ViewModeToggle } from "@/components/ViewModeToggle";
import { visibleCompanyValue } from "@/lib/public-content";
import { certificateSource, isCertificatePdf } from "@/lib/certificates";
import type { CertificateItem, CompanyProfileFile, SiteContent } from "@/lib/types";

type CertViewMode = "card" | "list";

function splitParagraphs(text: string) {
  return text
    .split(/\n+/)
    .map((p) => p.trim())
    .filter(Boolean);
}

function InfoBlock({ label, value }: { label: string; value: string }) {
  const text = visibleCompanyValue(value);
  if (!text) return null;
  return (
    <div className="bg-white p-4 md:p-5">
      <p className="text-[0.7rem] font-semibold tracking-[0.1em] text-[var(--steel)]">{label}</p>
      <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink)]">{text}</p>
    </div>
  );
}

function AboutSections({ profile }: { profile?: CompanyProfileFile }) {
  const { content, locale, t } = useLanguage();
  const { greeting, company, history, certificates } = content;
  const paragraphs = splitParagraphs(greeting.body);
  const lead = paragraphs[0] || "";
  const body = paragraphs.slice(1);
  const [certQuery, setCertQuery] = useState("");
  const [certView, setCertView] = useState<CertViewMode>("card");
  const [certificatePreview, setCertificatePreview] = useState<CertificateItem | null>(null);
  const allCerts = certificates || [];
  const profileUrl = certificateSource(profile?.url);
  const profileIsPdf = isCertificatePdf(profileUrl);

  const certSearch = certQuery.trim().toLowerCase();
  const filteredCerts = certSearch
    ? allCerts.filter((cert) => (cert.title || "").toLowerCase().includes(certSearch))
    : allCerts;

  return (
    <SiteFrame>
        <PageIntro eyebrow={t.aboutPageLabel} title={t.aboutPageTitle} lead={t.aboutPageLead} />

        <section id="greeting" className="section bg-white">
          <div className="container grid items-start gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
            <div>
              <p className="section-label">{t.aboutLabel}</p>
              <h2 className="section-title">{greeting.title}</h2>
              {lead ? (
                <p className="mt-4 max-w-xl text-[0.98rem] font-normal leading-relaxed text-[var(--ink)] md:text-[1.02rem]">
                  {lead}
                </p>
              ) : null}
              <div className="mt-5 max-w-xl space-y-3.5 text-[0.95rem] font-normal leading-relaxed text-[var(--muted)] md:text-[0.98rem]">
                {body.map((paragraph) => (
                  <p key={paragraph}>
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>
            <div className="grid min-h-36 place-items-center border border-[var(--line)] bg-[var(--surface)] px-7 py-10 sm:min-h-52 lg:self-center">
              <Image
                src="/images/kumsung-wordmark.webp"
                alt="Kumsung Architecture & Design"
                width={720}
                height={148}
                sizes="(min-width: 1024px) 384px, 75vw"
                className="h-auto w-full max-w-sm"
              />
            </div>
          </div>
        </section>

        <section id="profile" className="section" aria-labelledby="profile-title">
          <div className="container">
            <h2 id="profile-title" className="section-title">{locale === "ko" ? "회사 프로필" : "Company profile"}</h2>
            <p className="section-lead">
              {locale === "ko"
                ? "금성엔지니어링은 첸나이를 기반으로 인도와 해외의 건축·산업시설 프로젝트를 수행합니다. 기획과 설계부터 구조·기계·전기·소방 엔지니어링, 시공 지원까지 담당합니다."
                : "Based in Chennai, Kumsung Engineering works on building and industrial projects in India and overseas. Its work spans planning, design, structural and MEP engineering, fire protection, and construction support."}
            </p>
            <ul className="mt-6 grid gap-4 sm:grid-cols-3">
              {(locale === "ko"
                ? [["2018", "인도 법인 설립"], ["27건 이상", "프로젝트 수행"], ["100,000㎡ 이상", "누적 설계 면적"]]
                : [["2018", "Established in India"], ["27+ projects", "Project experience"], ["100,000+ m²", "Total area designed"]]
              ).map(([value, label]) => (
                <li key={label} className="border-t border-[var(--line)] pt-3">
                  <strong className="block text-xl font-semibold">{value}</strong>
                  <span className="text-[var(--muted)]">{label}</span>
                </li>
              ))}
            </ul>
            <p className="mt-5 text-sm text-[var(--muted)]">
              {locale === "ko" ? "2026년 10월 회사 브로슈어 기준" : "Figures as reported in the October 2026 company brochure"}
            </p>
            {profile && profileUrl && (
              <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-[var(--line)] pt-4 text-sm">
                {profileIsPdf && (
                  <button
                    type="button"
                    aria-haspopup="dialog"
                    onClick={() => setCertificatePreview({ title: locale === "ko" ? "회사 프로필" : "Company profile", image: profileUrl })}
                    className="inline-flex min-h-11 items-center rounded-sm border border-[var(--line)] bg-white px-4 font-semibold transition-colors hover:bg-[var(--surface)]"
                  >
                    {locale === "ko" ? "PDF 미리보기" : "Preview PDF"}
                  </button>
                )}
                <a href={`${profileUrl}?download=${encodeURIComponent(profile.name)}`} download={profile.name} className="inline-flex min-h-11 items-center rounded-sm bg-[var(--ink)] px-4 font-semibold text-white transition-colors hover:bg-[var(--muted)]">
                  {locale === "ko" ? "회사 프로파일 다운로드" : "Download company profile"}
                </a>
              </div>
            )}
          </div>
        </section>

        <section id="company" className="section bg-[#f5f7f9]">
          <div className="container">
            <p className="section-label">{t.companyLabel}</p>
            <h2 className="section-title">{t.companyTitle}</h2>
            <p className="section-lead">{t.companyLead}</p>

            <div className="mt-8 space-y-4">
              <div className="border border-[var(--line)] bg-white p-4 md:p-5">
                <p className="text-[0.7rem] font-semibold tracking-[0.1em] text-[var(--steel)]">
                  {t.fields.legalName}
                </p>
                <p className="mt-1.5 text-sm font-medium leading-snug text-[var(--ink)] md:text-[0.95rem]">
                  {company.legalName}
                </p>
              </div>

              <div className="grid gap-px overflow-hidden border border-[var(--line)] bg-[var(--line)] sm:grid-cols-2 lg:grid-cols-4">
                <InfoBlock label={t.fields.founded} value={company.founded} />
                <InfoBlock label={t.fields.employees} value={company.employees} />
                <InfoBlock label={t.fields.businessType} value={company.businessType} />
                <InfoBlock label={t.fields.cin} value={company.cin} />
              </div>

              <div className="border border-[var(--line)] bg-white p-4 md:p-5">
                <p className="text-[0.7rem] font-semibold tracking-[0.1em] text-[var(--steel)]">
                  {t.fields.businessItem}
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink)]">{company.businessItem}</p>
              </div>

              <div className="grid gap-px overflow-hidden border border-[var(--line)] bg-[var(--line)] sm:grid-cols-2">
                <InfoBlock label={t.fields.branchIndia} value={company.branchIndia} />
                <InfoBlock label={t.fields.chennaiOffice} value={company.chennaiOffice} />
              </div>

              <div className="border border-[var(--line)] bg-white p-4 md:p-5">
                <p className="text-[0.7rem] font-semibold tracking-[0.1em] text-[var(--steel)]">
                  {t.fields.email}
                </p>
                <a
                  href={`mailto:${company.email}`}
                  className="mt-1.5 inline-block text-sm text-[var(--ink)] underline-offset-4 hover:underline"
                >
                  {company.email}
                </a>
              </div>
            </div>
          </div>
        </section>

        <section id="history" className="section bg-white">
          <div className="container">
            <p className="section-label">{t.historyLabel}</p>
            <h2 className="section-title">{t.historyTitle}</h2>
            <p className="section-lead">{t.historyLead}</p>

            <ol className="mt-12 border-l border-[var(--line)] pl-6 md:pl-8">
              {history.map((item) => (
                <li key={`${item.date}-${item.detail}`} className="relative pb-8 last:pb-0">
                  <span className="absolute -left-[1.9rem] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-[var(--navy)] bg-white md:-left-[2.15rem]" />
                  <p className="font-display text-sm font-semibold tracking-wide text-[var(--steel)]">
                    {item.date}
                  </p>
                  <p className="mt-1 text-[1.02rem] text-[var(--ink)]">{item.detail}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {allCerts.length ? (
          <section id="certificates" className="section bg-[#f5f7f9]">
            <div className="container">
              <p className="section-label">{t.certLabel}</p>
              <h2 className="section-title">{t.certTitle}</h2>

              <div className="mt-6 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
                <p className="text-sm text-[var(--muted)]">
                  {certQuery.trim()
                    ? t.certResultCount(filteredCerts.length, allCerts.length)
                    : t.certTotalCount(allCerts.length)}
                </p>

                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-end">
                  <ViewModeToggle
                    value={certView}
                    onChange={setCertView}
                    listLabel={t.certViewList}
                    cardLabel={t.certViewCard}
                  />

                  <label className="block w-full max-w-md">
                    <span className="sr-only">{t.certSearch}</span>
                    <SafeSearchInput
                      value={certQuery}
                      onChange={(e) => setCertQuery(e.target.value)}
                      placeholder={t.certSearchPlaceholder}
                      aria-label={t.certSearch}
                      className="w-full border border-[var(--line)] bg-white px-3 py-2.5 text-sm outline-none focus:border-[var(--navy)]"
                    />
                  </label>
                </div>
              </div>

              {filteredCerts.length === 0 ? (
                <p className="mt-8 text-[var(--muted)]">{t.certNoResults}</p>
              ) : (
                <ul className={certView === "list" ? "mt-8 grid gap-px border border-[var(--line)] bg-[var(--line)]" : "mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4"}>
                  {filteredCerts.map((cert, index) => (
                    <li key={`${cert.title}-${index}`} className={certView === "list" ? "bg-white" : "border border-[var(--line)] bg-white"}>
                      {certificateSource(cert.image) ? (
                        <button type="button" aria-haspopup="dialog" onClick={() => setCertificatePreview(cert)} className={`flex min-h-12 w-full gap-3 px-4 py-3 text-left text-sm font-medium hover:underline underline-offset-4 ${certView === "list" ? "items-center" : "flex-wrap items-baseline"}`}>
                          <CertificateCover src={cert.image} className={certView === "list" ? "h-12 w-16 shrink-0" : "aspect-[4/3] w-full"} />
                          <span className="min-w-0 flex-1 break-words">{cert.title}</span>
                          <span className="shrink-0 text-xs text-[var(--muted)]">{isCertificatePdf(cert.image) ? "PDF" : (locale === "ko" ? "미리보기" : "Preview")}</span>
                        </button>
                      ) : <p className="px-4 py-3 text-sm">{cert.title}</p>}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </section>
        ) : null}
        <section id="clients" aria-labelledby="about-clients-title" className="section scroll-mt-24 bg-white">
          <div className="container">
            <h2 id="about-clients-title" className="section-title">{locale === "ko" ? "전체 고객사" : "All clients"}</h2>
            <ClientList showEmpty />
          </div>
        </section>
        {certificatePreview && (
          <CertificatePreview src={certificatePreview.image} title={certificatePreview.title} locale={locale} onClose={() => setCertificatePreview(null)} />
        )}
    </SiteFrame>
  );
}

export function AboutPage({
  content,
  initialLocale,
}: {
  content: SiteContent;
  initialLocale?: "ko" | "en";
}) {
  return (
    <LanguageProvider siteContent={content} initialLocale={initialLocale}>
      <AboutSections profile={content.companyProfile} />
    </LanguageProvider>
  );
}
