"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef, useState } from "react";
import { useLanguage } from "@/components/LanguageProvider";
import { siteNav } from "@/lib/ui";
import styles from "./PublicSite.module.css";

const MVS_URL = process.env.NEXT_PUBLIC_MVS_URL || "https://www.mvsystem.in";

export function SiteFrame({ children }: { children: React.ReactNode }) {
  const { locale, setLocale, t, content } = useLanguage();
  const pathname = usePathname() || "/";
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const links = siteNav(locale);
  const [about, services, projects, team, resources, enquiry] = links;
  const ko = locale === "ko";
  const footerGroups = [
    { title: ko ? "프로젝트" : "Projects", links: [projects, services, resources] },
    { title: ko ? "회사" : "About", links: [about, team, { href: "/about#clients", label: ko ? "고객사" : "Clients" }] },
    { title: ko ? "문의" : "Contact", links: [enquiry] },
  ];

  function currentPage(href: string): "page" | undefined {
    const [path] = href.split("#");
    return pathname === path || (path !== "/" && pathname.startsWith(`${path}/`)) ? "page" : undefined;
  }

  return (
    <div className={`site-shell ${styles.shell}`} lang={locale}>
      <a className={styles.skipLink} href="#main-content">{locale === "ko" ? "본문 바로가기" : "Skip to content"}</a>
      <header className={styles.header}>
        <div className={styles.headerBar}>
          <Link href="/" className={styles.wordmark}>
            <span className={styles.wordmarkSymbol}>
              <Image
                src="/images/kumsung-engineering-logo.png"
                alt=""
                width={1328}
                height={1184}
                sizes="(max-width: 44rem) 61px, 80px"
              />
            </span>
            <span className={styles.wordmarkName}>{ko ? "금성엔지니어링" : "Kumsung Engineering"}</span>
          </Link>
          <div className={styles.languages} role="group" aria-label={locale === "ko" ? "언어 선택" : "Language selection"}>
            <button type="button" lang="ko" aria-pressed={locale === "ko"} onClick={() => setLocale("ko")}>한국어</button>
            <button type="button" lang="en" aria-pressed={locale === "en"} onClick={() => setLocale("en")}>English</button>
          </div>
          <div
            className={styles.menu}
            onBlur={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget)) setMenuOpen(false);
            }}
            onKeyDown={(event) => {
              if (event.key === "Escape" && menuOpen) {
                setMenuOpen(false);
                menuButton.current?.focus();
              }
            }}
          >
            <button ref={menuButton} type="button" className={styles.menuToggle} aria-controls="public-navigation" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
              {t.menu}
            </button>
            <nav id="public-navigation" className={styles.navigation} aria-label={ko ? "상단 메뉴" : "Main navigation"} hidden={!menuOpen}>
              {links.map((link) => (
                <Link key={link.href} href={link.href} aria-current={currentPage(link.href)} onClick={() => setMenuOpen(false)}>{link.label}</Link>
              ))}
            </nav>
          </div>
        </div>
      </header>

      <main id="main-content" tabIndex={-1} className={styles.main}>{children}</main>

      <footer className={styles.footer}>
        <div className={styles.footerInner}>
          <div className={styles.footerBrand}>
            <h2><Link href="/">Kumsung Engineering</Link></h2>
            <p>{t.studioStatement}</p>
          </div>
          <nav className={styles.footerNav} aria-label={ko ? "하단 메뉴" : "Footer navigation"}>
            {footerGroups.map((group) => (
              <div key={group.title}>
                <h2>{group.title}</h2>
                <ul>
                  {group.links.map((link) => <li key={link.href}><Link href={link.href}>{link.label}</Link></li>)}
                  {group.links.some((link) => link.href === enquiry.href) && content.company.email && (
                    <li><a href={`mailto:${content.company.email}`}>{ko ? "이메일" : "Email"}</a></li>
                  )}
                </ul>
              </div>
            ))}
          </nav>
        </div>
        <div className={styles.footerBottom}>
          <p>© {new Date().getFullYear()} Kumsung Engineering Private Limited</p>
          <div className={styles.footerLinks}>
            <Link href="/admin">{t.footerAdmin}</Link>
            <a href={MVS_URL} target="_blank" rel="noopener noreferrer">{t.footerMvs}</a>
            <span>Developed by <a className="text-[#3c675b]" href="https://www.msventures.in/" target="_blank" rel="noopener noreferrer">Minsub Ventures</a></span>
          </div>
        </div>
      </footer>
    </div>
  );
}
