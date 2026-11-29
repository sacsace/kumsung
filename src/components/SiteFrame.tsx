"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ApplicationModal } from "@/components/ApplicationModal";
import { useLanguage } from "@/components/LanguageProvider";
import { siteNav } from "@/lib/ui";
import styles from "./PublicSite.module.css";

const MVS_URL = process.env.NEXT_PUBLIC_MVS_URL || "https://www.mvsystem.in";

export function SiteFrame({ children }: { children: React.ReactNode }) {
  const { locale, setLocale, t, content } = useLanguage();
  const pathname = usePathname() || "/";
  const [applyOpen, setApplyOpen] = useState(false);
  const hasTeam = Boolean(
    content.team?.ceo?.name?.trim() || content.team?.members?.some((member) => member.name?.trim()),
  );
  const links = siteNav(t, { includeTeam: hasTeam });

  function currentPage(href: string): "page" | undefined {
    const [path] = href.split("#");
    return pathname === path || (path !== "/" && pathname.startsWith(`${path}/`)) ? "page" : undefined;
  }

  return (
    <div className={`site-shell ${styles.shell}`} lang={locale}>
      <header className={styles.header}>
        <div className={styles.headerBar}>
          <Link href="/" className={styles.wordmark}>
            <Image
              src="/images/kumsung-wordmark.webp"
              alt="Kumsung Engineering"
              width={720}
              height={148}
              sizes="(min-width: 1200px) 180px, (min-width: 768px) 15vw, 116px"
            />
          </Link>
          <nav className={styles.navigation} aria-label={t.menu}>
            {links.map((link) => (
              <Link key={link.href} href={link.href} aria-current={currentPage(link.href)}>{link.label}</Link>
            ))}
            <button type="button" onClick={() => setApplyOpen(true)}>{t.nav.apply}</button>
          </nav>
          <div className={styles.languages} role="group" aria-label={locale === "ko" ? "언어 선택" : "Language selection"}>
            <button type="button" lang="ko" aria-pressed={locale === "ko"} onClick={() => setLocale("ko")}>한국어</button>
            <button type="button" lang="en" aria-pressed={locale === "en"} onClick={() => setLocale("en")}>English</button>
          </div>
        </div>
      </header>

      <main className={styles.main}>{children}</main>

      <footer className={styles.footer}>
        <p>© {new Date().getFullYear()} Kumsung Engineering Private Limited</p>
        <div className={styles.footerLinks}>
          {content.company.email && <a href={`mailto:${content.company.email}`}>{content.company.email}</a>}
          <Link href="/admin">{t.footerAdmin}</Link>
          <a href={MVS_URL} target="_blank" rel="noopener noreferrer">{t.footerMvs}</a>
          <span>Developed by <a className="text-[var(--signal)]" href="https://www.msventures.in/" target="_blank" rel="noopener noreferrer">Minsub Ventures</a></span>
        </div>
      </footer>
      <ApplicationModal open={applyOpen} onClose={() => setApplyOpen(false)} />
    </div>
  );
}
