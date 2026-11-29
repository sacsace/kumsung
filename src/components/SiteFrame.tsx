"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef, useState } from "react";
import { ApplicationModal } from "@/components/ApplicationModal";
import { useLanguage } from "@/components/LanguageProvider";
import { siteNav } from "@/lib/ui";
import styles from "./PublicSite.module.css";

const MVS_URL = process.env.NEXT_PUBLIC_MVS_URL || "https://www.mvsystem.in";

export function SiteFrame({ children }: { children: React.ReactNode }) {
  const { locale, setLocale, t, content } = useLanguage();
  const pathname = usePathname() || "/";
  const [applyOpen, setApplyOpen] = useState(false);
  const menu = useRef<HTMLDetailsElement>(null);
  const hasTeam = Boolean(
    content.team?.ceo?.name?.trim() || content.team?.members?.some((member) => member.name?.trim()),
  );
  const links = siteNav(t, { includeTeam: hasTeam });

  function closeMenu() {
    if (menu.current) menu.current.open = false;
  }

  return (
    <div className={`site-shell ${styles.shell}`} lang={locale}>
      <header className={styles.header}>
        <div className={styles.headerBar}>
          <Link href="/" className={styles.wordmark} onClick={closeMenu}>
            Kumsung Engineering
          </Link>
          <nav className={styles.desktopNav} aria-label={t.menu}>
            {links.filter(({ href }) => ["/about", "/services", "/performance", "/contact#inquiry"].includes(href)).map((link) => {
              const path = link.href.split("#")[0];
              return <Link key={link.href} href={link.href} onClick={closeMenu} aria-current={pathname === path || pathname.startsWith(`${path}/`) ? "page" : undefined}>{link.label}</Link>;
            })}
          </nav>
          <div className={styles.headerActions}>
            <div className={styles.languages} role="group" aria-label={locale === "ko" ? "언어" : "Language"}>
              <button type="button" aria-label="한국어" aria-pressed={locale === "ko"} onClick={() => setLocale("ko")}>KO</button>
              <button type="button" aria-label="English" aria-pressed={locale === "en"} onClick={() => setLocale("en")}>EN</button>
            </div>
            <details ref={menu} className={styles.menu}
              onKeyDown={(event) => {
                if (event.key !== "Escape" || !menu.current?.open) return;
                closeMenu();
                menu.current.querySelector("summary")?.focus();
              }}
            >
              <summary>{t.menu}</summary>
              <nav className={styles.menuPanel} aria-label={t.menu}>
                {links.map((link) => (
                  <Link key={link.href} href={link.href} onClick={closeMenu}>
                    {link.label}
                  </Link>
                ))}
                <button type="button" onClick={() => { closeMenu(); setApplyOpen(true); }}>{t.nav.apply}</button>
              </nav>
            </details>
          </div>
        </div>
      </header>

      <main className={styles.main}>{children}</main>

      <footer className={styles.footer}>
        <div>
          <Link href="/" className={styles.footerBrand}>Kumsung Engineering</Link>
          <p>© {new Date().getFullYear()} Kumsung Engineering Private Limited</p>
        </div>
        <div className={styles.footerLinks}>
          {content.company.email && <a href={`mailto:${content.company.email}`}>{content.company.email}</a>}
          <Link href="/admin">{t.footerAdmin}</Link>
          <a href={MVS_URL} target="_blank" rel="noopener noreferrer">{t.footerMvs}</a>
          <a href="https://www.msventures.in/" target="_blank" rel="noopener noreferrer">{t.developedBy} Minsub Ventures</a>
        </div>
      </footer>
      <ApplicationModal open={applyOpen} onClose={() => setApplyOpen(false)} />
    </div>
  );
}
