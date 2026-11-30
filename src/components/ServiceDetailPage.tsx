"use client";

import { LanguageProvider, useLanguage } from "@/components/LanguageProvider";
import { PageIntro } from "@/components/PageIntro";
import { SiteFrame } from "@/components/SiteFrame";
import { productPageUi } from "@/lib/products";
import type { Locale, ServiceBrandItem, SiteContent } from "@/lib/types";

function ServiceDetailSections({ brand }: { brand: ServiceBrandItem }) {
  const { locale } = useLanguage();
  const ui = productPageUi[locale];
  return (
    <SiteFrame>
        <PageIntro
          before={
            <a href="/services" className="text-sm text-[var(--muted)] hover:text-[var(--ink)]">
              ← {ui.back}
            </a>
          }
          eyebrow={brand.folder || undefined}
          title={brand.brand}
          lead={brand.lead}
        />

        <section className="section bg-white">
          <div className="container">
            <p className="section-label">{ui.docsLabel}</p>
            <h2 className="section-title">{ui.docsLabel}</h2>
            <p className="section-lead">{ui.docsLead}</p>

            {brand.products.length === 0 ? (
              <p className="mt-8 text-sm text-[var(--muted)]">{ui.empty}</p>
            ) : (
              <div className="mt-8 space-y-8">
                {brand.products.map((product) => (
                  <article
                    key={product.id}
                    id={product.id}
                    className="border-t border-[var(--line)] py-5"
                  >
                    <div className="flex flex-col justify-center">
                      <h3 className="text-[1.05rem] font-semibold tracking-wide text-[var(--ink)]">
                        {product.title}
                      </h3>
                      {product.description ? (
                        <p className="mt-4 whitespace-pre-line text-sm leading-relaxed text-[var(--muted)]">
                          {product.description}
                        </p>
                      ) : null}
                      {product.file ? (
                        <a
                          href={
                            product.fileName
                              ? `${product.file}?download=${encodeURIComponent(product.fileName)}`
                              : product.file
                          }
                          className="mt-5 inline-flex w-fit border border-[var(--navy)] bg-white px-4 py-2 text-sm font-semibold tracking-wide text-[var(--navy)] transition hover:bg-[var(--navy)] hover:!text-white"
                          download={product.fileName || true}
                        >
                          {ui.download}
                          {product.fileName ? (
                            <span className="ml-2 font-normal text-[var(--muted)]">
                              ({product.fileName})
                            </span>
                          ) : null}
                        </a>
                      ) : null}
                    </div>
                  </article>
                ))}
              </div>
            )}

            <div className="mt-12 border border-[var(--line)] bg-[#f5f7f9] p-5 md:flex md:items-center md:justify-between md:p-6">
              <p className="text-sm text-[var(--ink)]">{ui.contact}</p>
              <a
                href="/contact#inquiry"
                className="mt-3 inline-flex border border-[var(--navy)] bg-[var(--navy)] px-4 py-2 text-sm font-semibold tracking-wide !text-white md:mt-0"
              >
                {ui.contact}
              </a>
            </div>
          </div>
        </section>

    </SiteFrame>
  );
}

function LocalizedServiceDetail({ initialBrand }: { initialBrand: ServiceBrandItem }) {
  const { content, locale } = useLanguage();
  const brands = content.services?.brands || [];
  const brand = brands.find((item) => item.id === initialBrand.id) ||
    brands.find((item) => item.slug === initialBrand.slug) || initialBrand;
  return <ServiceDetailSections key={`${locale}:${brand.id || brand.slug}`} brand={brand} />;
}

export function ServiceDetailPage({
  content,
  initialLocale,
  brand,
}: {
  content: SiteContent;
  initialLocale: Locale;
  brand: ServiceBrandItem;
}) {
  return (
    <LanguageProvider siteContent={content} initialLocale={initialLocale}>
      <LocalizedServiceDetail initialBrand={brand} />
    </LanguageProvider>
  );
}
