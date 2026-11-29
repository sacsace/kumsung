import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ServiceDetailPage } from "@/components/ServiceDetailPage";
import { getContent } from "@/lib/content";
import { getRequestLocale } from "@/lib/locale";
import { resolveLocaleContent } from "@/lib/locale-content";
import { defaultServicesContent } from "@/lib/services-default";
import { getSiteUrl } from "@/lib/seo";
import type { ServiceBrandItem } from "@/lib/types";

export const dynamic = "force-dynamic";

type PageProps = {
  params: Promise<{ slug: string }>;
};

function findBrand(brands: ServiceBrandItem[], slug: string, otherBrands: ServiceBrandItem[]) {
  const translated = otherBrands.find((item) => item.slug === slug);
  return brands.find((item) => item.slug === slug) ||
    brands.find((item) => item.id === translated?.id);
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const [content, locale] = await Promise.all([getContent(), getRequestLocale()]);
  const services = resolveLocaleContent(content, locale).services || defaultServicesContent(locale);
  const brand = findBrand(services.brands, slug, content[locale === "ko" ? "en" : "ko"].services?.brands || []);
  if (!brand) return {};

  const siteUrl = getSiteUrl();
  const url = `${siteUrl}/services/${slug}`;
  const cover = brand.products[0]?.image;

  return {
    title: `${brand.brand} | Kumsung Engineering Private Limited`,
    description: brand.lead,
    alternates: { canonical: url },
    openGraph: {
      title: `${brand.brand} | Kumsung Engineering Private Limited`,
      description: brand.lead,
      url,
      images: cover ? [{ url: `${siteUrl}${cover}` }] : undefined,
    },
  };
}

export default async function Page({ params }: PageProps) {
  const { slug } = await params;
  const [content, locale] = await Promise.all([getContent(), getRequestLocale()]);
  const services = resolveLocaleContent(content, locale).services || defaultServicesContent(locale);
  const brand = findBrand(services.brands, slug, content[locale === "ko" ? "en" : "ko"].services?.brands || []);
  if (!brand) notFound();

  return <ServiceDetailPage content={content} initialLocale={locale} brand={brand} />;
}
