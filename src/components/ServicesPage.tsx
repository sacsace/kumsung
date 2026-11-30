"use client";

import { LanguageProvider, useLanguage } from "@/components/LanguageProvider";
import { PageIntro } from "@/components/PageIntro";
import { SiteFrame } from "@/components/SiteFrame";
import { servicesPageExtraUi } from "@/lib/products";
import { defaultServicesContent } from "@/lib/services-default";
import type { Locale, SiteContent } from "@/lib/types";

const ctaBtnClass =
  "inline-flex items-center justify-center border border-[var(--ink)] px-4 py-2 text-sm text-[var(--ink)] hover:bg-[var(--ink)] hover:!text-[var(--bg)]";

function ServicesSections() {
  const { locale, content, t } = useLanguage();
  const copy = content.services || defaultServicesContent(locale);
  const extra = servicesPageExtraUi[locale];
  const categories = (copy.categories || []).filter(
    (category) => (category.items || []).length > 0 || Boolean(category.file?.trim()),
  );
  const showCatalog = copy.brands.length > 0 || categories.length > 0;

  return (
    <SiteFrame>
        <PageIntro eyebrow={copy.label} title={copy.title} lead={copy.lead} />

        <section className="section bg-white">
          <div className="container">
            <p className="section-label">{copy.offeringsLabel}</p>
            <h2 className="section-title">{copy.offeringsTitle}</h2>
            <p className="section-lead">{copy.offeringsLead}</p>

            <div className="mt-8 grid gap-px overflow-hidden border border-[var(--line)] bg-[var(--line)] sm:grid-cols-2 lg:grid-cols-3">
              {copy.offerings.map((item) => (
                <div key={item.id} className="relative overflow-hidden bg-white p-5 md:p-6">
                  <h3 className="text-xl font-semibold">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[var(--muted)]">
                    {item.description}
                  </p>
                  <a href="/contact#inquiry" className="mt-4 inline-flex text-sm font-semibold text-[var(--signal)]">
                    {copy.ctaButton}
                  </a>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section" aria-labelledby="delivery-process">
          <div className="container">
            <h2 id="delivery-process" className="section-title">{locale === "ko" ? "프로젝트 진행 절차" : "Project delivery process"}</h2>
            <p className="section-lead">{locale === "ko" ? "각 단계의 결과를 발주처와 검토하고 승인을 받은 뒤 다음 단계로 넘어갑니다." : "We review each stage with the client and move forward after approval."}</p>
            <ol className="mt-6 grid list-decimal gap-x-10 gap-y-4 pl-6 sm:grid-cols-2">
              {(locale === "ko"
                ? ["계획 설계 및 마스터플랜", "설계 구체화 및 기계·전기 설계", "입찰 도면 및 물량내역서 작성", "시공 도면 작성 및 시공 검토"]
                : ["Schematic design and master planning", "Design development and mechanical and electrical design", "Tender drawings and bill of quantities", "Construction drawings and construction review"]
              ).map((step) => <li key={step} className="border-t border-[var(--line)] py-3">{step}</li>)}
            </ol>
          </div>
        </section>

        {showCatalog ? (
        <section className="section bg-[#f5f7f9]">
          <div className="container">
            <p className="section-label">{copy.equipmentLabel}</p>
            <h2 className="section-title">{copy.equipmentTitle}</h2>
            <p className="section-lead">{copy.equipmentLead}</p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {copy.brands.map((brand) => {
                return (
                  <a
                    key={brand.id || brand.slug}
                    href={`/services/${brand.slug}`}
                    className="group flex flex-col overflow-hidden border border-[var(--line)] bg-white transition-colors hover:border-[var(--steel)]"
                  >
                    <div className="flex flex-1 flex-col p-4 md:p-5">
                      <h3 className="text-[0.98rem] font-semibold tracking-wide text-[var(--ink)]">
                        {brand.brand}
                      </h3>
                      <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-[var(--muted)]">
                        {brand.lead}
                      </p>
                      <span className="mt-4 text-xs font-semibold tracking-[0.08em] text-[var(--steel)]">
                        {copy.viewDocs} →
                      </span>
                    </div>
                  </a>
                );
              })}
            </div>

            <div className="mt-10 space-y-4">
              {categories.map((category) => (
                <article
                  key={category.id}
                  id={category.id}
                  className="border border-[var(--line)] bg-white p-5 md:p-6"
                >
                  <h3 className="text-[1.02rem] font-semibold tracking-wide text-[var(--ink)]">
                    {category.title}
                  </h3>
                  <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[var(--muted)]">
                    {category.description}
                  </p>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {category.items.map((item) => (
                      <li key={`${category.id}-${item.slug}-${item.label}`}>
                        <a
                          href={`/services/${item.slug}`}
                          className="inline-flex items-center border border-[var(--line)] bg-[#f8fafb] px-3 py-1.5 text-sm font-medium text-[var(--ink)] transition-colors hover:border-[var(--steel)] hover:bg-white"
                        >
                          {item.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                  {category.file ? (
                    <a
                      href={
                        category.fileName
                          ? `${category.file}?download=${encodeURIComponent(category.fileName)}`
                          : category.file
                      }
                      className="mt-4 inline-flex w-fit border border-[var(--navy)] bg-white px-3.5 py-2 text-sm font-semibold tracking-wide text-[var(--navy)] transition hover:bg-[var(--navy)] hover:!text-white"
                      download={category.fileName || true}
                    >
                      {extra.download}
                      {category.fileName ? (
                        <span className="ml-2 font-normal text-[var(--muted)]">
                          ({category.fileName})
                        </span>
                      ) : null}
                    </a>
                  ) : null}
                </article>
              ))}
            </div>
          </div>
        </section>
        ) : null}

        <section className="section bg-white" aria-labelledby="services-faq">
          <div className="container">
            <h2 id="services-faq" className="section-title">{t.servicesFaqTitle}</h2>
            <div className="mt-5 max-w-3xl divide-y divide-[var(--line)] border-y border-[var(--line)]">
              {t.servicesFaq.map(([question, answer]) => (
                <details key={question} className="py-3">
                  <summary className="cursor-pointer font-semibold text-[var(--ink)]">{question}</summary>
                  <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[var(--muted)]">{answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="py-12">
          <div className="container flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <h2 className="font-display text-xl font-medium tracking-tight md:text-2xl">{copy.ctaTitle}</h2>
              <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">{copy.ctaLead}</p>
            </div>
            <div className="flex flex-wrap items-center gap-2.5">
              <a href="/contact#inquiry" className={ctaBtnClass}>
                {copy.ctaButton}
              </a>
            </div>
          </div>
        </section>
    </SiteFrame>
  );
}

export function ServicesPage({
  content,
  initialLocale,
}: {
  content: SiteContent;
  initialLocale: Locale;
}) {
  return (
    <LanguageProvider siteContent={content} initialLocale={initialLocale}>
      <ServicesSections />
    </LanguageProvider>
  );
}
