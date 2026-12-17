"use client";

import Link from "next/link";
import styles from "./admin.module.css";
import { FormEvent, type ReactNode, useCallback, useEffect, useId, useRef, useState } from "react";
import type {
  CertificateItem,
  ClientItem,
  CompanyProfileFile,
  GalleryItem,
  HistoryItem,
  Locale,
  LocaleContent,
  PerformanceItem,
  ProjectAttachment,
  SiteContent,
  TeamMember,
} from "@/lib/types";
import { normalizeProjectDate, sortPerformances } from "@/lib/types";
import type { Inquiry } from "@/lib/inquiry";
import { AdminDashboard } from "@/components/admin/AdminDashboard";
import { HeroSlidesEditor } from "@/components/admin/HeroSlidesEditor";
import { EditorColumns, EditorSection, Field, TextArea } from "@/components/admin/EditorLayout";
import { ServicesEditor } from "@/components/admin/ServicesEditor";
import { CertificatePreview } from "@/components/CertificatePreview";
import { CertificateCover } from "@/components/CertificateCover";
import { certificateSource, isCertificatePdf } from "@/lib/certificates";
import {
  adminMenu,
  adminMenuGroups,
  adminPreviewPaths,
  adminUi,
  type AdminSectionId,
  type AdminUi,
} from "@/lib/admin-ui";
import { defaultServicesContent } from "@/lib/services-default";

function AdminMark({ className = "" }: { className?: string }) {
  return (
    <span
      className={`inline-flex items-center justify-center bg-[var(--ink)] font-display font-medium text-[var(--bg)] ${className}`}
      aria-hidden
    >
      K
    </span>
  );
}

function hasOpenItemDraft() {
  return document.querySelector("[data-admin-item-draft]") !== null;
}

export default function AdminPage() {
  const [authed, setAuthed] = useState(false);
  const [checking, setChecking] = useState(true);
  const [password, setPassword] = useState("");
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [content, setContent] = useState<SiteContent | null>(null);
  const [editLocale, setEditLocale] = useState<Locale>("ko");
  const [section, setSection] = useState<AdminSectionId>("dashboard");
  const [pendingNavigation, setPendingNavigation] = useState<(() => void) | null>(null);
  const [heroSlideMode, setHeroSlideMode] = useState<"list" | "create" | "edit">("list");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [statusKey, setStatusKey] = useState<"" | "failed">("");
  const [saving, setSaving] = useState(false);
  const [loginError, setLoginError] = useState("");
  const [uploadsState, setUploadsState] = useState<"ok" | "setup" | "">("");
  const [storageRailway, setStorageRailway] = useState(false);
  const [savedAt, setSavedAt] = useState("");
  const [dirty, setDirty] = useState(false);
  const saveInFlight = useRef(false);
  const [loadError, setLoadError] = useState(false);
  const [authBusy, setAuthBusy] = useState(false);
  const menuToggle = useRef<HTMLButtonElement>(null);
  const sidebar = useRef<HTMLElement>(null);
  const contentRef = useRef<SiteContent | null>(null);
  const savedRef = useRef("");

  const loadStorageStatus = useCallback(async () => {
    try {
      const res = await fetch("/api/storage");
      if (!res.ok) return;
      const data = (await res.json()) as { state?: "ok" | "setup"; onRailway?: boolean };
      setUploadsState(data.state === "setup" ? "setup" : "ok");
      setStorageRailway(Boolean(data.onRailway));
    } catch {
      /* ignore */
    }
  }, []);

  const load = useCallback(async (signal?: AbortSignal) => {
    try {
      const authRes = await fetch("/api/auth", { signal });
      if (!authRes.ok) throw new Error("Session unavailable");
      const { authenticated } = (await authRes.json()) as { authenticated: boolean };
      if (signal?.aborted) return;
      setAuthed(authenticated);

      if (authenticated) {
        const res = await fetch("/api/content", { signal });
        if (!res.ok) throw new Error("Content unavailable");
        const data = (await res.json()) as SiteContent;
        if (signal?.aborted) return;
        contentRef.current = data;
        savedRef.current = JSON.stringify(data);
        setDirty(false);
        setContent(data);
        void loadStorageStatus();
      }
      setLoadError(false);
      return authenticated;
    } catch {
      if (!signal?.aborted) setLoadError(true);
    } finally {
      if (!signal?.aborted) setChecking(false);
    }
  }, [loadStorageStatus]);

  useEffect(() => {
    const controller = new AbortController();
    queueMicrotask(() => {
      if (!controller.signal.aborted) void load(controller.signal);
    });
    return () => controller.abort();
  }, [load]);

  useEffect(() => {
    if (!sidebarOpen) return;
    sidebar.current?.querySelector<HTMLButtonElement>('[aria-current="page"]')?.focus();
    function onMenuKey(event: KeyboardEvent) {
      if (window.matchMedia("(min-width: 64rem)").matches) return;
      if (event.key === "Escape") {
        setSidebarOpen(false);
        menuToggle.current?.focus();
      }
      if (event.key !== "Tab") return;
      const controls = sidebar.current?.querySelectorAll<HTMLElement>("a[href], button:not(:disabled)");
      if (!controls?.length) return;
      const first = controls[0];
      const last = controls[controls.length - 1];
      if (document.activeElement === (event.shiftKey ? first : last)) {
        event.preventDefault();
        (event.shiftKey ? last : first).focus();
      }
    }
    window.addEventListener("keydown", onMenuKey);
    return () => window.removeEventListener("keydown", onMenuKey);
  }, [sidebarOpen]);

  useEffect(() => {
    function onLeave(event: BeforeUnloadEvent) {
      if (!dirty && !hasOpenItemDraft()) return;
      event.preventDefault();
      event.returnValue = "";
    }
    window.addEventListener("beforeunload", onLeave);
    return () => window.removeEventListener("beforeunload", onLeave);
  }, [dirty]);

  async function onLogin(e: FormEvent) {
    e.preventDefault();
    if (authBusy) return;
    setAuthBusy(true);
    setLoginError("");
    try {
      const res = await fetch("/api/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      if (res.status === 401) {
        setLoginError("비밀번호가 올바르지 않습니다.");
        return;
      }
      if (res.status === 503) {
        setLoginError("서버의 관리자 세션 설정(ADMIN_SECRET)을 확인해 주세요.");
        return;
      }
      if (!res.ok) throw new Error("Login unavailable");
      setPassword("");
      setPasswordVisible(false);
      if ((await load()) === false) {
        setLoginError("로그인 세션을 저장하지 못했습니다. HTTPS 주소로 접속하고 쿠키 설정을 확인해 주세요.");
      }
    } catch {
      setLoginError("로그인할 수 없습니다. 관리자 설정과 연결 상태를 확인하세요.");
    } finally {
      setAuthBusy(false);
    }
  }

  async function onLogout() {
    if (saveInFlight.current || authBusy || ((dirty || hasOpenItemDraft()) && !window.confirm(t.unsavedLeave))) return;
    setAuthBusy(true);
    try {
      const res = await fetch("/api/auth", { method: "DELETE" });
      if (!res.ok) throw new Error("Logout unavailable");
      setAuthed(false);
      setContent(null);
      setDirty(false);
      setSavedAt("");
      setStatusKey("");
      setSection("dashboard");
      setSidebarOpen(false);
      contentRef.current = null;
      savedRef.current = "";
    } catch {
      window.alert(editLocale === "ko" ? "로그아웃에 실패했습니다. 다시 시도하세요." : "Could not sign out. Try again.");
    } finally {
      setAuthBusy(false);
    }
  }

  const persistContent = useCallback(async (next: SiteContent) => {
    if (saveInFlight.current || authBusy || contentRef.current !== next) return;
    const snapshot = JSON.stringify(next);
    if (snapshot === savedRef.current) return;
    saveInFlight.current = true;
    setSaving(true);
    setStatusKey("");
    try {
      const res = await fetch("/api/content", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: snapshot,
      });
      if (!res.ok) throw new Error("Save failed");
      savedRef.current = snapshot;
      setDirty(JSON.stringify(contentRef.current) !== snapshot);
      setSavedAt(new Date().toISOString());
    } catch {
      setStatusKey("failed");
    } finally {
      saveInFlight.current = false;
      setSaving(false);
    }
  }, [authBusy]);

  useEffect(() => {
    if (!authed || !content || !dirty || saving || authBusy || statusKey === "failed") return;
    const timer = window.setTimeout(() => void persistContent(content), 400);
    return () => window.clearTimeout(timer);
  }, [authed, content, dirty, saving, authBusy, statusKey, persistContent]);

  function buildNextContent(next: LocaleContent): SiteContent | null {
    const current = contentRef.current;
    if (!current) return null;
    return { ...current, [editLocale]: next };
  }

  function updateLocale(next: LocaleContent, changeOther?: (content: LocaleContent) => LocaleContent) {
    const nextContent = buildNextContent(next);
    if (!nextContent) return;
    if (changeOther) {
      const other = editLocale === "ko" ? "en" : "ko";
      nextContent[other] = changeOther(nextContent[other]);
    }
    updateContent(nextContent);
  }

  function updateContent(nextContent: SiteContent) {
    contentRef.current = nextContent;
    setContent(nextContent);
    setDirty(JSON.stringify(nextContent) !== savedRef.current);
    setStatusKey("");
  }

  if (loadError) {
    return (
      <div className={styles.center} lang="ko">
        <div className={styles.login}>
          <p role="alert">관리자 데이터를 불러오지 못했습니다.</p>
          <button type="button" className={styles.primary} disabled={checking} onClick={() => {
            setChecking(true);
            void load();
          }}>다시 시도</button>
        </div>
      </div>
    );
  }

  if (checking) {
    return (
      <div className="flex min-h-[100svh] items-center justify-center bg-[var(--bg)] px-4 text-[var(--muted)]">
        로딩 중…
      </div>
    );
  }

  if (!authed) {
    return (
      <div className={styles.center} lang="ko">
        <form
          onSubmit={onLogin}
          className={styles.login}
        >
          <h1 className="font-display text-xl font-bold text-[var(--ink)] sm:text-2xl">
            관리자 로그인
          </h1>
          <p className="mt-3 text-sm text-[var(--muted)]">사이트 콘텐츠(한/영)를 수정합니다.</p>
          <label htmlFor="admin-login-password" className="mt-6 block text-sm font-medium text-[var(--ink)]">
            비밀번호
          </label>
          <div className="relative mt-2">
            <input
              id="admin-login-password"
              type={passwordVisible ? "text" : "password"}
              autoComplete="current-password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full border border-[var(--line)] py-2.5 pr-12 pl-3 outline-none focus:border-[var(--navy)] [&::-ms-reveal]:hidden"
              autoFocus
            />
            <button
              type="button"
              aria-controls="admin-login-password"
              aria-label={passwordVisible ? "비밀번호 숨기기" : "비밀번호 보기"}
              className="absolute inset-y-0 right-0 grid w-11 place-items-center text-[var(--muted)] hover:text-[var(--ink)] focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-[var(--navy)]"
              onClick={() => setPasswordVisible(!passwordVisible)}
            >
              <svg aria-hidden="true" className="size-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                <path d="M2 12s3.6-6 10-6 10 6 10 6-3.6 6-10 6-10-6-10-6Z" />
                <circle cx="12" cy="12" r="2.5" />
                {passwordVisible && <path d="m3 3 18 18" />}
              </svg>
            </button>
          </div>
          {loginError && <p role="alert" className="mt-3 text-sm text-red-700">{loginError}</p>}
          <button type="submit" className={styles.primary + " mt-6 w-full"} disabled={authBusy}>
            {authBusy ? "로그인 중…" : "로그인"}
          </button>
          <Link href="/" className="mt-4 block text-center text-sm text-[var(--muted)] hover:text-[var(--ink)]">
            ← 사이트로 돌아가기
          </Link>
        </form>
      </div>
    );
  }

  if (!content) {
    return (
      <div className="flex min-h-[100svh] items-center justify-center bg-[var(--bg)] px-4 text-[var(--muted)]">
        콘텐츠 로딩 중…
      </div>
    );
  }

  const localeContent = content[editLocale];
  const menu = adminMenu(editLocale);
  const menuGroups = adminMenuGroups(editLocale);
  const t = adminUi(editLocale);
  const activeMenu = menu.find((item) => item.id === section)!;
  const previewPath = adminPreviewPaths[section];
  const editingContent = Boolean(previewPath) || section === "clients";

  function navigateWithDraftCheck(action: () => void) {
    if (hasOpenItemDraft()) {
      setPendingNavigation(() => action);
    } else {
      action();
    }
  }

  function navigate(next: AdminSectionId) {
    function selectSection() {
      if (next !== section) setHeroSlideMode("list");
      setSection(next);
      setSidebarOpen(false);
      if (sidebarOpen) menuToggle.current?.focus();
    }

    if (next === section) selectSection();
    else navigateWithDraftCheck(selectSection);
  }

  return (
    <div className={styles.shell} lang={editLocale}>
      {pendingNavigation && (
        <ConfirmDialog
          title={t.leaveItemDraftTitle}
          message={t.leaveItemDraft}
          confirmLabel={t.leaveItemDraftContinue}
          cancelLabel={t.confirmCancel}
          onConfirm={() => {
            setPendingNavigation(null);
            pendingNavigation();
          }}
          onCancel={() => setPendingNavigation(null)}
        />
      )}
      {/* Mobile overlay */}
      {sidebarOpen && (
        <button
          type="button"
          className="fixed inset-0 z-30 bg-black/35 lg:hidden"
          aria-label={t.closeMenu}
          tabIndex={-1}
          onClick={() => navigate(section)}
        />
      )}

      {/* Sidebar — fixed in viewport; only its own nav scrolls if needed */}
      <aside
        className={styles.sidebar}
        ref={sidebar}
        data-open={sidebarOpen}
        id="admin-sidebar"
      >
        <div className="shrink-0 border-b border-[var(--line)] px-5 py-5">
          <Link href="/" className="flex items-center gap-3" aria-label="Kumsung Engineering Private Limited">
            <AdminMark className="h-9 w-9 text-base" />
            <span>
              <span className="block font-display text-sm tracking-[-0.03em]">Kumsung</span>
              <span className="mt-0.5 block text-[0.68rem] tracking-[0.14em] text-[var(--muted)] uppercase">
                Admin
              </span>
            </span>
          </Link>
        </div>

        <nav aria-label={editLocale === "ko" ? "관리자 메뉴" : "Admin navigation"} className="min-h-0 flex-1 overflow-y-auto px-3 py-4">
          {menuGroups.map((group, groupIndex) => (
            <div key={group.id} className={groupIndex === 0 ? "" : "mt-3 border-t border-[var(--line)] pt-3"}>
              <p className="px-3 pb-1.5 text-[0.65rem] tracking-[0.14em] text-[var(--muted)] uppercase">
                {group.label}
              </p>
              <div>
                {group.items.map((item) => {
                  const active = section === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => navigate(item.id)}
                      aria-current={active ? "page" : undefined}
                      className={styles.navItem}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>

        <div className="shrink-0 space-y-2 border-t border-[var(--line)] px-5 py-4 text-sm">
          <Link href="/" target="_blank" rel="noreferrer" className="block text-[var(--muted)] hover:text-[var(--ink)]">
            {t.viewSite}
          </Link>
          <button
            type="button"
            onClick={onLogout}
            disabled={saving || authBusy}
            className="block text-[var(--muted)] hover:text-[var(--ink)]"
          >
            {t.logout}
          </button>
        </div>
      </aside>

      {/* Main — header fixed; only body scrolls */}
      <div className="flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden">
        <header className={styles.header}>
          <div className="flex flex-wrap items-center justify-between gap-3 px-3 py-3 sm:px-4 md:px-6">
            <div className="flex min-w-0 items-center gap-3">
              <button
                type="button"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center border border-[var(--line)] lg:hidden"
                ref={menuToggle}
                aria-label={t.openMenu}
                aria-expanded={sidebarOpen}
                aria-controls="admin-sidebar"
                onClick={() => setSidebarOpen(true)}
              >
                <span className="flex w-4 flex-col gap-1">
                  <span className="h-px w-full bg-[var(--ink)]" />
                  <span className="h-px w-full bg-[var(--ink)]" />
                  <span className="h-px w-full bg-[var(--ink)]" />
                </span>
              </button>
              <AdminMark className="hidden h-8 w-8 text-sm sm:inline-flex lg:hidden" />
              <div className="min-w-0">
                <h1 className="font-display text-lg font-bold sm:text-xl">
                  {activeMenu.label}
                </h1>
                <p className="text-xs text-[var(--muted)]">{activeMenu.desc}</p>
              </div>
            </div>

            <div className="flex min-w-0 flex-wrap items-center gap-x-3 gap-y-2">
              {editingContent || dirty || saving || statusKey === "failed" ? (
                <>
                  {editingContent && (
                    <div role="group" aria-label={editLocale === "ko" ? "편집 언어" : "Editing language"} className={styles.localeControls}>
                      {(["ko", "en"] as const).map((code) => (
                        <button
                          key={code}
                          type="button"
                          onClick={() => {
                            if (code === editLocale) return;
                            navigateWithDraftCheck(() => {
                              setHeroSlideMode("list");
                              setEditLocale(code);
                            });
                          }}
                          aria-pressed={editLocale === code}
                          aria-label={code === "ko" ? "한국어" : "English"}
                          className={styles.secondary}
                        >
                          {code === "ko" ? "한국어" : "English"}
                        </button>
                      ))}
                    </div>
                  )}
                  <div className={styles.publishControls}>
                    <p role="status" data-state={statusKey === "failed" ? "failed" : dirty ? "dirty" : "clean"} className={styles.saveState}>
                      {saving
                        ? t.saving
                        : statusKey === "failed"
                          ? t.saveFailed
                          : dirty
                            ? t.unsaved
                            : savedAt
                              ? t.savedAt(
                                  new Date(savedAt).toLocaleTimeString(
                                    editLocale === "ko" ? "ko-KR" : "en-GB",
                                    { hour: "2-digit", minute: "2-digit" },
                                  ),
                                )
                              : t.noChanges}
                    </p>
                    {previewPath && <Link
                      href={previewPath}
                      target="_blank"
                      rel="noreferrer"
                      className={styles.secondary}
                    >
                      {editLocale === "ko" ? "공개 페이지" : "Published page"}
                    </Link>}
                    {statusKey === "failed" && (
                      <button
                        type="button"
                        onClick={() => setStatusKey("")}
                        disabled={authBusy}
                        className={styles.secondary}
                      >
                        {editLocale === "ko" ? "저장 다시 시도" : "Retry saving"}
                      </button>
                    )}
                  </div>
                </>
              ) : null}
            </div>
          </div>
        </header>

        {uploadsState === "setup" && section !== "system" && (
          <button type="button" onClick={() => navigate("system")} className={styles.warning}>
            {t.storageSetup} <span className="ml-2 underline">{t.storageOpen}</span>
          </button>
        )}

        <main className={styles.workspace}>
        {section === "dashboard" ? (
          <AdminDashboard locale={editLocale} content={content} onNavigate={navigate} />
        ) : section === "system" ? (
          <div className="px-3 py-5 sm:px-4 md:px-6 md:py-6 lg:px-8">
            <Panel title={t.systemTitle}>
              <p className="text-sm font-semibold">
                {uploadsState === "setup" ? t.storageSetup : uploadsState === "ok" ? t.storageOk :
                  editLocale === "ko" ? "저장소 상태를 확인할 수 없습니다." : "Storage status is unavailable."}
              </p>
              {uploadsState && <p className="mt-3 text-sm leading-relaxed text-[var(--muted)]">
                {uploadsState === "setup" ? t.systemSetup : t.systemOk}
              </p>}
              {uploadsState === "ok" && !storageRailway ? (
                <p className="mt-3 text-sm leading-relaxed text-[var(--muted)]">{t.systemLocal}</p>
              ) : null}
              {uploadsState === "setup" ? (
                <p className="mt-3 text-sm leading-relaxed text-[var(--muted)]">{t.systemHow}</p>
              ) : null}
              <p className="mt-3 text-sm text-[var(--muted)]">{t.systemBackup}</p>
            </Panel>
          </div>
        ) : section === "inquiries" ? (
          <div className="px-3 py-5 sm:px-4 md:px-6 md:py-6 lg:px-8">
            <div className="w-full min-w-0">
              <InquiriesPanel ui={t} />
            </div>
          </div>
        ) : section === "mail" ? (
          <div className="px-3 py-5 sm:px-4 md:px-6 md:py-6 lg:px-8">
            <div className="w-full min-w-0 max-w-xl">
              <MailPanel ui={t} />
            </div>
          </div>
        ) : section === "security" ? (
          <div className="px-3 py-5 sm:px-4 md:px-6 md:py-6 lg:px-8">
            <div className="w-full min-w-0 max-w-xl">
              <PasswordPanel />
            </div>
          </div>
        ) : (
        <div className="px-3 py-5 sm:px-4 md:px-6 md:py-6 lg:px-8">
            <div key={editLocale} className={styles.editorStack}>
              {editingContent && (
                <p className="border border-[var(--line)] bg-white px-4 py-3 text-sm text-[var(--muted)]">
                  {section === "performance" ? t.performanceLanguageHint : t.languageFallbackHint}
                </p>
              )}
              {section === "hero" && (
                <Panel
                  title={t.hero}
                  hint={
                    heroSlideMode === "list"
                      ? t.heroSlidesHint
                      : undefined
                  }
                >
                  {heroSlideMode === "list" && (
                    <>
                      <div className="border border-[var(--line)] bg-white p-4">
                        <p className="text-[0.68rem] tracking-[0.14em] text-[var(--muted)] uppercase">
                          {t.heroPreviewTitle}
                        </p>
                        <p className="mt-2 font-display text-2xl tracking-[-0.03em]">
                          {localeContent.hero.headline.trim() || t.noTitle}
                        </p>
                        <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">
                          {localeContent.hero.subheadline.trim() || "—"}
                        </p>
                      </div>
                      <Field
                        label={t.heroFallbackHeadline}
                        value={localeContent.hero.headline}
                        onChange={(v) =>
                          updateLocale({
                            ...localeContent,
                            hero: { ...localeContent.hero, headline: v },
                          })
                        }
                      />
                      <TextArea
                        label={t.heroFallbackBody}
                        value={localeContent.hero.subheadline}
                        onChange={(v) =>
                          updateLocale({
                            ...localeContent,
                            hero: { ...localeContent.hero, subheadline: v },
                          })
                        }
                      />
                      <Field
                        label={t.ctaLabel}
                        value={localeContent.hero.ctaLabel}
                        onChange={(v) =>
                          updateLocale({
                            ...localeContent,
                            hero: { ...localeContent.hero, ctaLabel: v },
                          })
                        }
                      />
                      <Field
                        label={t.ctaHref}
                        value={localeContent.hero.ctaHref}
                        onChange={(v) =>
                          updateLocale({
                            ...localeContent,
                            hero: { ...localeContent.hero, ctaHref: v },
                          })
                        }
                      />
                    </>
                  )}
                  <HeroSlidesEditor
                    hero={localeContent.hero}
                    locale={editLocale}
                    ui={t}
                    onModeChange={setHeroSlideMode}
                    onChange={(hero) =>
                      updateLocale({
                        ...localeContent,
                        hero,
                      })
                    }
                  />
                </Panel>
              )}

              {section === "greeting" && (
                <EditorSection title={t.greeting} description={t.greetingPlacement}>
                  <Field
                    label={t.title}
                    value={localeContent.greeting.title}
                    onChange={(v) =>
                      updateLocale({
                        ...localeContent,
                        greeting: { ...localeContent.greeting, title: v },
                      })
                    }
                  />
                  <TextArea
                    label={t.body}
                    rows={12}
                    value={localeContent.greeting.body}
                    onChange={(v) =>
                      updateLocale({
                        ...localeContent,
                        greeting: { ...localeContent.greeting, body: v },
                      })
                    }
                  />
                </EditorSection>
              )}

              {section === "company" && (
                <>
                  <CompanyProfileEditor
                    ui={t}
                    profile={content.companyProfile}
                    onChange={(companyProfile) => {
                      const current = contentRef.current;
                      if (current) updateContent({ ...current, companyProfile });
                    }}
                  />
                  {([
                    { title: t.companyOverviewSection, keys: ["legalName", "founded", "employees", "businessType", "businessItem"] },
                    { title: t.companyContactSection, keys: ["email", "phone", "chennaiOffice", "chennaiMapEmbed", "branchIndia", "branchIndiaMapEmbed"] },
                    { title: t.companyRegistrationSection, keys: ["cin", "pan", "tan"] },
                  ] as const).map(({ title, keys }) => (
                    <EditorSection key={title} title={title}>
                      <EditorColumns>
                        {keys.map((key) => (
                          <Field
                            key={key}
                            label={t.companyFields[key]}
                            value={localeContent.company[key]}
                            onChange={(value) => updateLocale({
                              ...localeContent,
                              company: { ...localeContent.company, [key]: value },
                            })}
                          />
                        ))}
                      </EditorColumns>
                    </EditorSection>
                  ))}

                  <CertificatesEditor
                    ui={t}
                    locale={editLocale}
                    items={localeContent.certificates || []}
                    onChange={(certificates) =>
                      updateLocale({ ...localeContent, certificates })
                    }
                  />
                </>
              )}

              {section === "history" && (
                <HistoryEditor
                  items={localeContent.history}
                  onChange={(history) => updateLocale({ ...localeContent, history })}
                />
              )}

              {section === "performance" && (
                <PerformanceEditor
                  ui={t}
                  items={localeContent.performances}
                  onSave={(performances, project, deletedProjectId) => {
                    const previousProject = project && localeContent.performances.find(({ id }) => id === project.id);
                    updateLocale({
                      ...localeContent,
                      performances,
                    }, (other) => {
                      if (deletedProjectId) {
                        return {
                          ...other,
                          performances: other.performances.filter(({ id }) => id !== deletedProjectId),
                        };
                      }
                      if (!project || other.performances.some(({ id }) => id === project.id)) return other;
                      // For older one-language projects, keep the copy already visible through public fallback.
                      return { ...other, performances: [...other.performances, previousProject ?? project] };
                    });
                  }}
                />
              )}

              {section === "services" && (
                <ServicesEditor
                  ui={t}
                  services={localeContent.services || defaultServicesContent(editLocale)}
                  onChange={(services) => updateLocale({ ...localeContent, services })}
                />
              )}

              {section === "clients" && (
                <ClientsEditor
                  ui={t}
                  clients={
                    localeContent.clients || {
                      title: editLocale === "ko" ? "고객사" : "Clients",
                      lead: "",
                      items: [],
                    }
                  }
                  onChange={(clients) => updateLocale({ ...localeContent, clients })}
                />
              )}

              {section === "team" && (
                <TeamEditor
                  ui={t}
                  team={
                    localeContent.team || {
                      title: editLocale === "ko" ? "팀원 소개" : "Our Team",
                      lead: "",
                      ceo: { name: "", role: "", bio: "", photo: "" },
                      members: [],
                    }
                  }
                  onChange={(team) => updateLocale({ ...localeContent, team })}
                />
              )}

              {section === "gallery" && (
                <GalleryEditor
                  ui={t}
                  gallery={
                    localeContent.gallery || {
                      title: editLocale === "ko" ? "갤러리" : "Gallery",
                      lead: "",
                      items: [],
                    }
                  }
                  onChange={(gallery) => updateLocale({ ...localeContent, gallery })}
                />
              )}

            </div>
        </div>
        )}
        </main>
      </div>
    </div>
  );
}

function ensureHistoryIds(items: HistoryItem[]): HistoryItem[] {
  return items.map((item, index) =>
    item.id
      ? item
      : {
          ...item,
          id: `h-${index}-legacy`,
        },
  );
}

function HistoryEditor({
  items,
  onChange,
}: {
  items: HistoryItem[];
  onChange: (items: HistoryItem[]) => void;
}) {
  const rows = ensureHistoryIds(items);
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  function updateItem(index: number, patch: Partial<HistoryItem>) {
    onChange(rows.map((item, i) => (i === index ? { ...item, ...patch } : item)));
  }

  function addItem() {
    onChange([...rows, { id: crypto.randomUUID(), date: "", detail: "" }]);
    setOpenIndex(rows.length);
  }

  function removeItem(index: number) {
    onChange(rows.filter((_, i) => i !== index));
  }

  function moveItem(index: number, direction: -1 | 1) {
    const nextIndex = index + direction;
    if (nextIndex < 0 || nextIndex >= rows.length) return;
    const next = [...rows];
    [next[index], next[nextIndex]] = [next[nextIndex], next[index]];
    onChange(next);
  }

  const openItem = openIndex !== null ? rows[openIndex] : null;

  return (
    <Panel
      title="연혁"
      hint={openItem ? undefined : "항목을 누르면 세부 화면에서 수정하고 삭제할 수 있습니다."}
    >
      {openItem && openIndex !== null ? (
        <div className="grid gap-4">
          <div className="flex items-center justify-between gap-3">
            <h3 className="text-sm font-bold">연혁 수정</h3>
            <button
              type="button"
              onClick={() => {
                setOpenIndex(null);
              }}
              className="text-sm text-[var(--muted)] hover:underline"
            >
              목록으로
            </button>
          </div>
          <label className="grid gap-1.5 text-sm">
            <span className="font-medium">날짜</span>
            <input
              value={openItem.date}
              onChange={(e) => updateItem(openIndex, { date: e.target.value })}
              placeholder="2021.11"
              className="w-full border border-[var(--line)] bg-white px-3 py-2 text-sm outline-none focus:border-[var(--navy)]"
            />
          </label>
          <label className="grid gap-1.5 text-sm">
            <span className="font-medium">내용</span>
            <input
              value={openItem.detail}
              onChange={(e) => updateItem(openIndex, { detail: e.target.value })}
              placeholder="연혁 내용을 입력하세요"
              className="w-full border border-[var(--line)] bg-white px-3 py-2 text-sm outline-none focus:border-[var(--navy)]"
            />
          </label>
          <div className="flex justify-between gap-2">
            <button
              type="button"
              onClick={() => {
                removeItem(openIndex);
                setOpenIndex(null);
              }}
              className="text-sm text-red-600 hover:underline"
            >
              삭제
            </button>
            <button
              type="button"
              onClick={() => {
                setOpenIndex(null);
              }}
              className="btn border border-[var(--line)] bg-white text-sm"
            >
              목록으로
            </button>
          </div>
        </div>
      ) : (
        <>
          <div className="flex justify-end">
            <button
              type="button"
              onClick={addItem}
              className="btn border border-[var(--line)] bg-white text-sm"
            >
              + 연혁 추가
            </button>
          </div>
          <div className="overflow-hidden border border-[var(--line)]">
            {rows.length === 0 ? (
              <p className="px-4 py-8 text-center text-sm text-[var(--muted)]">
                등록된 연혁이 없습니다. 위 버튼으로 추가하세요.
              </p>
            ) : (
              rows.map((item, index) => (
                <div
                  key={item.id || `row-${index}`}
                  className="flex items-center gap-3 border-b border-[var(--line)] last:border-b-0"
                >
                  <button
                    type="button"
                    onClick={() => setOpenIndex(index)}
                    className="flex min-w-0 flex-1 items-baseline gap-4 px-4 py-3 text-left hover:bg-[#f7f6f3]"
                  >
                    <span className="w-24 shrink-0 text-sm text-[var(--muted)]">{item.date || "날짜 없음"}</span>
                    <span className="truncate text-sm font-medium">{item.detail || "(내용 없음)"}</span>
                  </button>
                  <div className="flex shrink-0 items-center gap-1 pr-3">
                    <button
                      type="button"
                      onClick={() => moveItem(index, -1)}
                      disabled={index === 0}
                      className="border border-[var(--line)] px-2 py-1.5 text-xs disabled:opacity-30"
                      aria-label="위로"
                    >
                      ↑
                    </button>
                    <button
                      type="button"
                      onClick={() => moveItem(index, 1)}
                      disabled={index === rows.length - 1}
                      className="border border-[var(--line)] px-2 py-1.5 text-xs disabled:opacity-30"
                      aria-label="아래로"
                    >
                      ↓
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </>
      )}
    </Panel>
  );
}

function ensurePerformanceIds(items: PerformanceItem[]): PerformanceItem[] {
  return sortPerformances(
    items.map((item, index) =>
      item.id
        ? item
        : {
            ...item,
            id: `p-${index}-legacy`,
          },
    ),
    true,
  );
}

function PerformanceEditor({
  ui,
  items,
  onSave,
}: {
  ui: AdminUi;
  items: PerformanceItem[];
  onSave: (items: PerformanceItem[], project?: PerformanceItem, deletedProjectId?: string) => void;
}) {
  const rows = ensurePerformanceIds(items);
  const [draft, setDraft] = useState<PerformanceItem | null>(null);
  const [pendingDelete, setPendingDelete] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);
  type SortColumn = "date" | "detail" | "client";
  const [sort, setSort] = useState<{ column: SortColumn; direction: "ascending" | "descending" }>({
    column: "date",
    direction: "descending",
  });
  const sortedRows = sort.column === "date"
    ? sortPerformances(rows, sort.direction === "descending")
    : [...rows].sort((a, b) => {
      const direction = sort.direction === "ascending" ? 1 : -1;
      return direction * (a[sort.column] || "").localeCompare(b[sort.column] || "", undefined, { sensitivity: "base", numeric: true });
    });
  const sortHeaders: { column: SortColumn; label: string; className: string }[] = [
    { column: "date", label: ui.date, className: "w-28 sm:w-36" },
    { column: "detail", label: ui.performanceName, className: "" },
    { column: "client", label: ui.performanceClient, className: "hidden w-1/4 sm:table-cell" },
  ];

  function sortBy(column: SortColumn) {
    setSort((current) => ({
      column,
      direction: current.column === column
        ? current.direction === "ascending" ? "descending" : "ascending"
        : column === "date" ? "descending" : "ascending",
    }));
  }

  function updateDraft(patch: Partial<PerformanceItem>) {
    setDraft((current) => current ? { ...current, ...patch } : current);
  }

  function saveDraft() {
    if (!draft?.detail.trim() || uploading) return;
    const project = { ...draft, detail: draft.detail.trim() };
    onSave(existing ? rows.map((item) => item.id === project.id ? project : item) : [...rows, project], project);
    setDraft(null);
  }

  function confirmRemove() {
    if (!pendingDelete) return;
    onSave(rows.filter(({ id }) => id !== pendingDelete), undefined, pendingDelete);
    setDraft(null);
    setPendingDelete(null);
  }

  const existing = draft && rows.find(({ id }) => id === draft.id);
  const openItem = draft;

  return (
    <>
      <Panel title={ui.performance} hint={openItem ? undefined : ui.performanceHint}>
        {openItem ? (
          <form className="grid gap-4" data-admin-item-draft onSubmit={(event) => { event.preventDefault(); saveDraft(); }}>
            <div className="flex items-center justify-between gap-3">
              <h3 className="text-sm font-bold">{existing ? ui.edit : ui.performanceAdd}</h3>
              <button type="button" disabled={uploading} onClick={() => setDraft(null)} className="text-sm text-[var(--muted)] hover:underline">
                {ui.backToList}
              </button>
            </div>
            <label className="grid gap-1.5 text-sm">
              <span className="font-medium">{ui.date}</span>
              <input
                type="date"
                value={normalizeProjectDate(openItem.date) ?? ""}
                onChange={(e) => updateDraft({ date: e.target.value })}
                className="w-full border border-[var(--line)] bg-white px-3 py-2 text-sm outline-none focus:border-[var(--navy)]"
              />
              {normalizeProjectDate(openItem.date) === undefined && (
                <span className="text-[var(--muted)]">{openItem.date}</span>
              )}
            </label>
            <label className="grid gap-1.5 text-sm">
              <span className="font-medium">{ui.performanceName}</span>
              <input
                value={openItem.detail}
                onChange={(e) => updateDraft({ detail: e.target.value })}
                required
                className="w-full border border-[var(--line)] bg-white px-3 py-2 text-sm outline-none focus:border-[var(--navy)]"
              />
            </label>
            <label className="grid gap-1.5 text-sm">
              <span className="font-medium">{ui.performanceClient}</span>
              <input
                value={openItem.client}
                onChange={(e) => updateDraft({ client: e.target.value })}
                className="w-full border border-[var(--line)] bg-white px-3 py-2 text-sm outline-none focus:border-[var(--navy)]"
              />
            </label>
            <TextArea
              label={ui.performanceScope}
              value={openItem.scope || ""}
              onChange={(scope) => updateDraft({ scope })}
              rows={3}
            />
            <TextArea
              label={ui.performanceNotes}
              value={openItem.notes || ""}
              onChange={(notes) => updateDraft({ notes })}
              rows={4}
            />
            <ProjectCoverField
              key={openItem.id}
              ui={ui}
              image={openItem.image || ""}
              onChange={(image) => updateDraft({ image })}
              uploading={uploading}
              setUploading={setUploading}
            />
            <ProjectAttachmentsField
              ui={ui}
              items={openItem.attachments ?? []}
              onChange={(attachments) => updateDraft({ attachments })}
              uploading={uploading}
              setUploading={setUploading}
            />
            <div className="flex flex-wrap items-center justify-between gap-2">
              {existing && (
                <button type="button" disabled={uploading} onClick={() => setPendingDelete(existing.id ?? null)} className="text-sm text-red-600 hover:underline">
                  {ui.delete}
                </button>
              )}
              <button type="submit" disabled={uploading || !openItem.detail.trim()} className="btn btn-primary ml-auto text-sm disabled:opacity-50">
                {ui.performanceSave}
              </button>
            </div>
          </form>
        ) : (
          <>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-sm text-[var(--muted)]">{ui.total(rows.length)}</p>
          <button
            type="button"
            onClick={() => setDraft({ id: crypto.randomUUID(), date: "", detail: "", client: "" })}
            className="btn border border-[var(--line)] bg-white text-sm"
          >
            {ui.performanceAdd}
          </button>
        </div>

        {rows.length === 0 ? (
          <p className="border border-[var(--line)] px-4 py-10 text-center text-sm text-[var(--muted)]">{ui.performanceEmpty}</p>
        ) : (
          <div className="overflow-x-auto border border-[var(--line)]">
            <table aria-label={ui.performance} className="w-full table-fixed text-left text-sm">
              <thead className="border-b border-[var(--line)] bg-[#f4f6f5]">
                <tr>
                  {sortHeaders.map(({ column, label, className }) => (
                    <th key={column} scope="col" className={className} aria-sort={sort.column === column ? sort.direction : undefined}>
                      <button type="button" onClick={() => sortBy(column)} className="flex w-full items-center gap-1 px-4 py-3 text-left hover:underline">
                        {label}
                        <span aria-hidden="true" className="text-[var(--muted)]">
                          {sort.column === column ? sort.direction === "ascending" ? "↑" : "↓" : "↕"}
                        </span>
                      </button>
                    </th>
                  ))}
                  <th scope="col" className="w-20 px-4 py-3 text-right">{ui.actions}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--line)]">
                {sortedRows.map((item) => (
                  <tr key={item.id} onClick={() => setDraft(item)} className="cursor-pointer hover:bg-[#f7f6f3]">
                    <td className="px-4 py-3 text-[var(--muted)]">{item.date || "—"}</td>
                    <td className="truncate px-4 py-3 font-medium" title={item.detail}>{item.detail || "—"}</td>
                    <td className="hidden truncate px-4 py-3 text-[var(--muted)] sm:table-cell" title={item.client}>{item.client || "—"}</td>
                    <td className="px-4 py-3 text-right">
                      <button type="button" onClick={(event) => { event.stopPropagation(); setDraft(item); }} aria-label={`${ui.edit} · ${item.detail}`} className="hover:underline">
                        {ui.edit}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
          </>
        )}
      </Panel>

      {pendingDelete !== null && (
        <ConfirmDialog
          title={ui.confirmTitle}
          message={ui.performanceDeleteConfirm}
          confirmLabel={ui.confirmOk}
          cancelLabel={ui.confirmCancel}
          onConfirm={confirmRemove}
          onCancel={() => setPendingDelete(null)}
        />
      )}
    </>
  );
}

function ProjectAttachmentsField({ ui, items, onChange, uploading, setUploading }: {
  ui: AdminUi;
  items: ProjectAttachment[];
  onChange: (items: ProjectAttachment[]) => void;
  uploading: boolean;
  setUploading: (uploading: boolean) => void;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [uploadingAttachments, setUploadingAttachments] = useState(false);
  const [failedFiles, setFailedFiles] = useState<string[]>([]);

  async function upload(files: File[]) {
    setUploading(true);
    setUploadingAttachments(true);
    setFailedFiles([]);
    const added: ProjectAttachment[] = [];
    const failures: string[] = [];
    try {
      for (const file of files) {
        try {
          const body = new FormData();
          body.append("file", file);
          const response = await fetch("/api/upload", { method: "POST", body });
          if (!response.ok) throw new Error("Upload failed");
          const { url } = (await response.json()) as { url: string };
          const type = isCertificatePdf(url) ? "pdf"
            : /\.(mp4|webm)$/i.test(url) ? "video"
            : /\.(jpg|png|webp|gif)$/i.test(url) ? "image" : null;
          if (!type) throw new Error("Unsupported attachment");
          added.push({ url, name: file.name, type });
        } catch {
          failures.push(file.name);
        }
      }
      if (added.length) onChange([...items, ...added]);
      setFailedFiles(failures);
    } finally {
      setUploadingAttachments(false);
      setUploading(false);
    }
  }

  return (
    <fieldset className="space-y-3">
      <legend className="text-sm font-medium">{ui.projectAttachments}</legend>
      <p className="text-xs text-[var(--muted)]">{ui.projectAttachmentHint}</p>
      <button type="button" disabled={uploading} onClick={() => inputRef.current?.click()} className={styles.secondary}>
        <span aria-hidden="true">＋</span> {ui.projectAttachFiles}
      </button>
      {uploadingAttachments && <p role="status" className="text-xs text-[var(--muted)]">{ui.projectUploading}</p>}
      <input
        ref={inputRef}
        type="file"
        multiple
        accept=".jpg,.jpeg,.png,.webp,.gif,.mp4,.webm,.pdf"
        disabled={uploading}
        hidden
        onChange={(event) => {
          const files = Array.from(event.currentTarget.files ?? []);
          event.currentTarget.value = "";
          if (files.length) void upload(files);
        }}
      />
      {failedFiles.length > 0 && <p role="alert" className="text-sm text-red-600">{ui.projectAttachmentError} · {failedFiles.join(", ")}</p>}
      {items.length > 0 && (
        <ul className="divide-y divide-[var(--line)] border border-[var(--line)]">
          {items.map((item) => (
            <li key={item.url} className="flex items-center justify-between gap-3 px-3 py-2 text-sm">
              <a href={item.url} target="_blank" rel="noreferrer" className="min-w-0 truncate underline">{item.name}</a>
              <button type="button" disabled={uploading} className="shrink-0 text-red-600 hover:underline" onClick={() => onChange(items.filter(({ url }) => url !== item.url))}>
                {ui.delete}
              </button>
            </li>
          ))}
        </ul>
      )}
    </fieldset>
  );
}

function ProjectCoverField({ ui, image, onChange, uploading, setUploading }: {
  ui: AdminUi;
  image: string;
  onChange: (url: string) => void;
  uploading: boolean;
  setUploading: (uploading: boolean) => void;
}) {
  const [error, setError] = useState("");

  async function upload(file: File) {
    setUploading(true);
    setError("");
    try {
      const body = new FormData();
      body.append("file", file);
      const response = await fetch("/api/upload", { method: "POST", body });
      if (!response.ok) throw new Error("Upload failed");
      const { url } = (await response.json()) as { url?: string };
      if (!url) throw new Error("Missing image URL");
      onChange(url);
    } catch {
      setError(ui.heroUploadFailed);
    } finally {
      setUploading(false);
    }
  }

  return (
    <div className="grid gap-3">
      <ImageAttach
        label={ui.performanceCover}
        hint={ui.performanceCoverHint}
        value={image}
        uploading={uploading}
        fit="contain"
        onFile={(file) => void upload(file)}
        onClear={() => onChange("")}
      />
      {error && <p role="alert" className="text-sm text-red-600">{error}</p>}
    </div>
  );
}

function MailPanel({ ui }: { ui: AdminUi }) {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [testing, setTesting] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [enabled, setEnabled] = useState(false);
  const [host, setHost] = useState("smtp.gmail.com");
  const [port, setPort] = useState("465");
  const [secure, setSecure] = useState(true);
  const [user, setUser] = useState("");
  const [pass, setPass] = useState("");
  const [hasPassword, setHasPassword] = useState(false);
  const [fromName, setFromName] = useState("Kumsung Engineering Private Limited");
  const [fromEmail, setFromEmail] = useState("");
  const [to, setTo] = useState("admin@kumsungindia.com");

  useEffect(() => {
    void (async () => {
      setLoading(true);
      const res = await fetch("/api/mail");
      setLoading(false);
      if (!res.ok) return;
      const data = await res.json();
      setEnabled(Boolean(data.enabled));
      setHost(data.host || "smtp.gmail.com");
      setPort(String(data.port || 465));
      setSecure(Boolean(data.secure));
      setUser(data.user || "");
      setHasPassword(Boolean(data.hasPassword));
      setFromName(data.fromName || "Kumsung Engineering Private Limited");
      setFromEmail(data.fromEmail || "");
      setTo(data.to || "admin@kumsungindia.com");
    })();
  }, []);

  async function onSave(e: FormEvent) {
    e.preventDefault();
    setSaving(true);
    setMessage("");
    setError("");
    const res = await fetch("/api/mail", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        enabled,
        host,
        port: Number(port) || 465,
        secure,
        user,
        pass,
        fromName,
        fromEmail,
        to,
      }),
    });
    setSaving(false);
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      setError(data.error || "저장 실패");
      return;
    }
    setPass("");
    setHasPassword(Boolean(data.settings?.hasPassword));
    setMessage(ui.mailSaved);
  }

  async function onTest() {
    setTesting(true);
    setMessage("");
    setError("");
    const res = await fetch("/api/mail", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "test" }),
    });
    setTesting(false);
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      setError(data.error || "테스트 발송 실패");
      return;
    }
    setMessage(ui.mailTestOk);
  }

  if (loading) {
    return <p className="text-sm text-[var(--muted)]">{ui.loading}</p>;
  }

  return (
    <form onSubmit={onSave}>
      <Panel title={ui.mailTitle} hint={ui.mailHint}>
        <p className="rounded-md border border-[var(--line)] bg-[#f8fafb] px-3 py-2 text-xs leading-relaxed text-[var(--muted)]">
          {ui.mailGuide}
        </p>

        <label className="flex items-center gap-2 text-sm font-medium text-[var(--ink)]">
          <input
            type="checkbox"
            checked={enabled}
            onChange={(e) => setEnabled(e.target.checked)}
            className="h-4 w-4"
          />
          {ui.mailEnabled}
        </label>

        <label className="block min-w-0 text-sm font-medium text-[var(--ink)]">
          {ui.mailHost}
          <input
            type="text"
            value={host}
            onChange={(e) => setHost(e.target.value)}
            className="mt-1.5 w-full border border-[var(--line)] px-3 py-2 outline-none focus:border-[var(--navy)]"
            placeholder="smtp.gmail.com"
            required
          />
        </label>

        <div className="grid gap-3 sm:grid-cols-2">
          <label className="block min-w-0 text-sm font-medium text-[var(--ink)]">
            {ui.mailPort}
            <input
              type="number"
              value={port}
              onChange={(e) => {
                setPort(e.target.value);
                if (e.target.value === "465") setSecure(true);
                if (e.target.value === "587") setSecure(false);
              }}
              className="mt-1.5 w-full border border-[var(--line)] px-3 py-2 outline-none focus:border-[var(--navy)]"
              required
            />
          </label>
          <label className="flex items-end gap-2 pb-2 text-sm font-medium text-[var(--ink)]">
            <input
              type="checkbox"
              checked={secure}
              onChange={(e) => setSecure(e.target.checked)}
              className="h-4 w-4"
            />
            {ui.mailSecure}
          </label>
        </div>

        <label className="block min-w-0 text-sm font-medium text-[var(--ink)]">
          {ui.mailUser}
          <input
            type="email"
            value={user}
            onChange={(e) => setUser(e.target.value)}
            className="mt-1.5 w-full border border-[var(--line)] px-3 py-2 outline-none focus:border-[var(--navy)]"
            placeholder="you@gmail.com"
            required={enabled}
          />
        </label>

        <label className="block min-w-0 text-sm font-medium text-[var(--ink)]">
          {ui.mailPass}
          <input
            type="password"
            value={pass}
            onChange={(e) => setPass(e.target.value)}
            className="mt-1.5 w-full border border-[var(--line)] px-3 py-2 outline-none focus:border-[var(--navy)]"
            placeholder={hasPassword ? "••••••••••••••••" : "xxxx xxxx xxxx xxxx"}
            autoComplete="new-password"
          />
          <span className="mt-1 block text-xs font-normal text-[var(--muted)]">{ui.mailPassKeep}</span>
        </label>

        <label className="block min-w-0 text-sm font-medium text-[var(--ink)]">
          {ui.mailFromName}
          <input
            type="text"
            value={fromName}
            onChange={(e) => setFromName(e.target.value)}
            className="mt-1.5 w-full border border-[var(--line)] px-3 py-2 outline-none focus:border-[var(--navy)]"
          />
        </label>

        <label className="block min-w-0 text-sm font-medium text-[var(--ink)]">
          {ui.mailFromEmail}
          <input
            type="email"
            value={fromEmail}
            onChange={(e) => setFromEmail(e.target.value)}
            className="mt-1.5 w-full border border-[var(--line)] px-3 py-2 outline-none focus:border-[var(--navy)]"
            placeholder={user || "you@gmail.com"}
          />
        </label>

        <label className="block min-w-0 text-sm font-medium text-[var(--ink)]">
          {ui.mailTo}
          <input
            type="email"
            value={to}
            onChange={(e) => setTo(e.target.value)}
            className="mt-1.5 w-full border border-[var(--line)] px-3 py-2 outline-none focus:border-[var(--navy)]"
            placeholder="admin@kumsungindia.com"
            required={enabled}
          />
        </label>

        {error ? <p className="text-sm text-red-600">{error}</p> : null}
        {message ? <p className="text-sm text-emerald-700">{message}</p> : null}

        <div className="flex flex-wrap gap-2 pt-1">
          <button
            type="submit"
            disabled={saving}
            className="bg-[var(--navy)] px-4 py-2.5 text-sm font-medium text-white hover:opacity-90 disabled:opacity-60"
          >
            {saving ? ui.saving : ui.mailSave}
          </button>
          <button
            type="button"
            onClick={() => void onTest()}
            disabled={testing || saving}
            className="border border-[var(--line)] bg-white px-4 py-2.5 text-sm text-[var(--ink)] hover:bg-[#f5f7f9] disabled:opacity-60"
          >
            {testing ? ui.saving : ui.mailTest}
          </button>
        </div>
      </Panel>
    </form>
  );
}

function PasswordPanel() {
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setSaving(true);
    setMessage("");
    setError("");

    const res = await fetch("/api/auth/password", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ currentPassword, newPassword, confirmPassword }),
    });

    setSaving(false);
    const data = await res.json().catch(() => ({}));

    if (!res.ok) {
      setError(data.error || "비밀번호 변경에 실패했습니다.");
      return;
    }

    setCurrentPassword("");
    setNewPassword("");
    setConfirmPassword("");
    setMessage("비밀번호가 변경되었습니다. 다음 로그인부터 새 비밀번호를 사용하세요.");
  }

  return (
    <form onSubmit={onSubmit}>
      <Panel
        title="비밀번호 변경"
        hint="현재 비밀번호 확인 후 새 비밀번호로 변경합니다. 변경된 비밀번호는 서버에 안전하게 저장됩니다."
      >
        <label className="block min-w-0 text-sm font-medium text-[var(--ink)]">
          현재 비밀번호
          <input
            type="password"
            value={currentPassword}
            onChange={(e) => setCurrentPassword(e.target.value)}
            className="mt-1.5 w-full min-w-0 border border-[var(--line)] px-3 py-2 outline-none focus:border-[var(--navy)]"
            autoComplete="current-password"
            required
          />
        </label>
        <label className="block min-w-0 text-sm font-medium text-[var(--ink)]">
          새 비밀번호
          <input
            type="password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            className="mt-1.5 w-full min-w-0 border border-[var(--line)] px-3 py-2 outline-none focus:border-[var(--navy)]"
            autoComplete="new-password"
            minLength={6}
            required
          />
        </label>
        <label className="block min-w-0 text-sm font-medium text-[var(--ink)]">
          새 비밀번호 확인
          <input
            type="password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            className="mt-1.5 w-full min-w-0 border border-[var(--line)] px-3 py-2 outline-none focus:border-[var(--navy)]"
            autoComplete="new-password"
            minLength={6}
            required
          />
        </label>

        {error && <p className="text-sm text-red-600">{error}</p>}
        {message && <p className="text-sm text-emerald-700">{message}</p>}

        <button type="submit" className="btn btn-primary w-full sm:w-auto" disabled={saving}>
          {saving ? "변경 중…" : "비밀번호 변경"}
        </button>
      </Panel>
    </form>
  );
}

function InquiriesPanel({ ui }: { ui: AdminUi }) {
  const [items, setItems] = useState<Inquiry[]>([]);
  const [loading, setLoading] = useState(true);
  const [pendingId, setPendingId] = useState<string | null>(null);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const [error, setError] = useState(false);
  const load = useCallback(async (signal?: AbortSignal) => {
    try {
      const res = await fetch("/api/inquiries", { signal });
      if (!res.ok) throw new Error("Inquiries unavailable");
      const next = (await res.json()) as Inquiry[];
      if (signal?.aborted) return;
      setItems(next);
      setError(false);
    } catch {
      if (!signal?.aborted) setError(true);
    } finally {
      if (!signal?.aborted) setLoading(false);
    }
  }, []);

  function refresh() {
    setLoading(true);
    void load();
  }

  useEffect(() => {
    const controller = new AbortController();
    queueMicrotask(() => {
      if (!controller.signal.aborted) void load(controller.signal);
    });
    return () => controller.abort();
  }, [load]);

  async function confirmRemove() {
    if (!pendingId) return;
    const id = pendingId;
    setPendingId(null);
    const res = await fetch(`/api/inquiries?id=${encodeURIComponent(id)}`, { method: "DELETE" });
    if (res.ok) {
      setItems((prev) => prev.filter((item) => item.id !== id));
      setSelectedId((current) => (current === id ? null : current));
    }
  }

  async function updateInquiry(id: string, patch: Partial<Inquiry>) {
    const res = await fetch("/api/inquiries", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, ...patch }),
    });
    if (!res.ok) return;
    const next = (await res.json()) as Inquiry;
    setItems((prev) => prev.map((item) => (item.id === id ? next : item)));
  }

  function openInquiry(item: Inquiry) {
    setSelectedId(item.id);
    if (!item.status || item.status === "new") {
      void updateInquiry(item.id, { status: "read" });
    }
  }

  const selected = items.find((item) => item.id === selectedId) ?? null;

  return (
    <>
      <Panel title={ui.inquiriesTitle} hint={selected ? undefined : ui.inquiriesHint}>
        {error && <div role="alert"><p>{ui.inquiriesLoadFailed}</p><button type="button" onClick={refresh} className={styles.secondary}>{ui.inquiriesRefresh}</button></div>}
        {loading ? (
          <p className="text-sm text-[var(--muted)]">{ui.inquiriesLoading}</p>
        ) : selected ? (
          <div className="grid gap-4">
            <div className="flex items-center justify-between gap-3">
              <h3 className="text-sm font-bold">{selected.name}</h3>
              <button type="button" onClick={() => setSelectedId(null)} className="text-sm text-[var(--muted)] hover:underline">
                {ui.backToList}
              </button>
            </div>
            <p className="text-sm text-[var(--muted)]">
              {selected.email}
              {selected.phone ? ` · ${selected.phone}` : ""}
              {selected.company ? ` · ${selected.company}` : ""}
              {selected.location ? ` · ${selected.location}` : ""}
              {selected.service ? ` · ${selected.service}` : ""}
              {selected.schedule ? ` · ${selected.schedule}` : ""}
            </p>
            {selected.files?.length ? (
              <p className="text-sm text-[var(--muted)]">{selected.files.join(", ")}</p>
            ) : null}
            <time className="text-xs text-[var(--muted)]">{new Date(selected.createdAt).toLocaleString()}</time>
            <label className="grid gap-1.5 text-sm">
              <span className="font-medium">{ui.inquiryStatus}</span>
              <select
                value={selected.status || "new"}
                onChange={(event) =>
                  void updateInquiry(selected.id, {
                    status: event.target.value as Inquiry["status"],
                  })
                }
                className="border border-[var(--line)] bg-white px-3 py-2"
              >
                <option value="new">{ui.inquiryStatusNew}</option>
                <option value="read">{ui.inquiryStatusRead}</option>
                <option value="replied">{ui.inquiryStatusReplied}</option>
              </select>
            </label>
            <label className="grid gap-1.5 text-sm">
              <span className="font-medium">{ui.inquiryAssignee}</span>
              <input
                value={selected.assignee || ""}
                onChange={(event) =>
                  setItems((prev) =>
                    prev.map((item) =>
                      item.id === selected.id ? { ...item, assignee: event.target.value } : item,
                    ),
                  )
                }
                onBlur={(event) => void updateInquiry(selected.id, { assignee: event.target.value })}
                className="border border-[var(--line)] bg-white px-3 py-2"
              />
            </label>
            <p className="whitespace-pre-wrap text-sm leading-relaxed">{selected.message}</p>
            <div className="flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => setPendingId(selected.id)}
                className="text-sm text-red-600 hover:underline"
              >
                {ui.inquiriesDelete}
              </button>
              <button type="button" onClick={() => setSelectedId(null)} className="btn border border-[var(--line)] bg-white text-sm">
                {ui.backToList}
              </button>
            </div>
          </div>
        ) : items.length === 0 ? (
          <p className="text-sm text-[var(--muted)]">{ui.inquiriesEmpty}</p>
        ) : (
          <div className="overflow-hidden border border-[var(--line)]">
            {items.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => openInquiry(item)}
                className="flex w-full items-baseline justify-between gap-4 border-b border-[var(--line)] px-4 py-3 text-left last:border-b-0 hover:bg-[#f7f6f3]"
              >
                <span className="min-w-0">
                  <span className="block truncate text-sm font-medium">{item.name}</span>
                  <span className="block truncate text-xs text-[var(--muted)]">
                    {item.status === "replied"
                      ? ui.inquiryStatusReplied
                      : item.status === "read"
                        ? ui.inquiryStatusRead
                        : ui.inquiryStatusNew}
                    {item.assignee ? ` · ${item.assignee}` : ""}
                  </span>
                </span>
                <time className="shrink-0 text-xs text-[var(--muted)]">
                  {new Date(item.createdAt).toLocaleDateString()}
                </time>
              </button>
            ))}
          </div>
        )}
      </Panel>
      {pendingId !== null && (
        <ConfirmDialog
          title={ui.confirmTitle}
          message={ui.inquiryDeleteConfirm}
          confirmLabel={ui.confirmOk}
          cancelLabel={ui.confirmCancel}
          onConfirm={() => void confirmRemove()}
          onCancel={() => setPendingId(null)}
        />
      )}
    </>
  );
}

function ConfirmDialog({
  title,
  message,
  confirmLabel,
  cancelLabel,
  onConfirm,
  onCancel,
}: {
  title: string;
  message: string;
  confirmLabel: string;
  cancelLabel: string;
  onConfirm: () => void;
  onCancel: () => void;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const cancelRef = useRef<HTMLButtonElement>(null);
  const titleId = useId();
  const descriptionId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || dialog.open) return;
    dialog.showModal();
    cancelRef.current?.focus();
  }, []);

  return (
    <dialog
      ref={dialogRef}
      role="alertdialog"
      aria-labelledby={titleId}
      aria-describedby={descriptionId}
      className={styles.confirmDialog}
      onClose={onCancel}
      onClick={(event) => {
        if (event.target === event.currentTarget) event.currentTarget.close();
      }}
    >
      <div className={styles.confirmBody}>
        <span className={styles.confirmIcon} aria-hidden="true">
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
            <path d="M10.3 4.2 2.7 17.5A2 2 0 0 0 4.4 20h15.2a2 2 0 0 0 1.7-2.5L13.7 4.2a2 2 0 0 0-3.4 0Z" />
            <path d="M12 9v4m0 3h.01" />
          </svg>
        </span>
        <h3 id={titleId}>{title}</h3>
        <p id={descriptionId}>{message}</p>
      </div>
      <div className={styles.confirmActions}>
        <button ref={cancelRef} type="button" className={styles.secondary} onClick={() => dialogRef.current?.close()}>
          {cancelLabel}
        </button>
        <button type="button" className={styles.confirmDelete} onClick={onConfirm}>
          {confirmLabel}
        </button>
      </div>
    </dialog>
  );
}

function emptyClientItem(): ClientItem {
  return { id: `c-${Date.now()}`, name: "", logo: "" };
}

function ClientsEditor({
  ui,
  clients,
  onChange,
}: {
  ui: AdminUi;
  clients: { title: string; lead: string; items: ClientItem[] };
  onChange: (clients: { title: string; lead: string; items: ClientItem[] }) => void;
}) {
  const [mode, setMode] = useState<"list" | "create" | "edit">("list");
  const [editingIndex, setEditingIndex] = useState<number | null>(null);
  const [draft, setDraft] = useState<ClientItem>(emptyClientItem);
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState("");
  const [pendingDelete, setPendingDelete] = useState<number | null>(null);

  function openCreate() {
    setMode("create");
    setEditingIndex(null);
    setDraft(emptyClientItem());
    setUploadError("");
  }

  function openEdit(index: number) {
    setMode("edit");
    setEditingIndex(index);
    setDraft({ ...clients.items[index] });
    setUploadError("");
  }

  function cancelForm() {
    setMode("list");
    setEditingIndex(null);
    setDraft(emptyClientItem());
    setUploadError("");
  }

  function saveForm() {
    if (mode === "create") {
      onChange({ ...clients, items: [...clients.items, draft] });
    } else if (mode === "edit" && editingIndex !== null) {
      onChange({
        ...clients,
        items: clients.items.map((item, i) => (i === editingIndex ? draft : item)),
      });
    }
    cancelForm();
  }

  function removeItem(index: number) {
    setPendingDelete(index);
  }

  function confirmRemove() {
    if (pendingDelete === null) return;
    const index = pendingDelete;
    setPendingDelete(null);
    if (editingIndex === index) cancelForm();
    else if (editingIndex !== null && editingIndex > index) setEditingIndex(editingIndex - 1);
    onChange({
      ...clients,
      items: clients.items.filter((_, i) => i !== index),
    });
  }

  async function uploadLogo(file: File) {
    setUploadError("");
    setUploading(true);
    const body = new FormData();
    body.append("file", file);
    const res = await fetch("/api/upload", { method: "POST", body });
    setUploading(false);
    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      setUploadError(data.error || "업로드 실패");
      return;
    }
    const data = (await res.json()) as { url: string };
    setDraft((prev) => ({ ...prev, logo: data.url }));
  }

  return (
    <>
    <Panel
      title={ui.clients}
      hint={ui.clientsHint}
    >
      <Field
        label={ui.sectionTitle}
        value={clients.title}
        onChange={(v) => onChange({ ...clients, title: v })}
      />
      <TextArea
        label={ui.intro}
        value={clients.lead}
        onChange={(v) => onChange({ ...clients, lead: v })}
      />

      {mode === "list" && (
      <>
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--line)] pt-4">
        <p className="text-sm text-[var(--muted)]">{ui.total(clients.items.length)}</p>
        <button
          type="button"
          onClick={openCreate}
          className="btn btn-primary text-sm"
          disabled={mode !== "list"}
        >
          {ui.register}
        </button>
      </div>

      <div className="overflow-x-auto border border-[var(--line)]">
        <table className="w-full min-w-[28rem] border-collapse text-sm">
          <thead>
            <tr className="border-b border-[var(--line)] bg-[#f5f7f9] text-left text-xs font-semibold text-[var(--muted)]">
              <th className="w-12 px-3 py-2.5 text-center">No</th>
              <th className="w-16 px-3 py-2.5">로고</th>
              <th className="px-3 py-2.5">고객사명</th>
            </tr>
          </thead>
          <tbody>
            {clients.items.length === 0 ? (
              <tr>
                <td colSpan={3} className="px-4 py-10 text-center text-[var(--muted)]">
                  등록된 고객사가 없습니다. 등록 버튼으로 추가하세요.
                </td>
              </tr>
            ) : (
              clients.items.map((item, index) => (
                <tr
                  key={item.id}
                  onClick={() => openEdit(index)}
                  className="cursor-pointer border-b border-[var(--line)] bg-white last:border-b-0 hover:bg-[#f7f6f3]"
                >
                  <td className="px-3 py-2.5 text-center text-[var(--muted)]">{index + 1}</td>
                  <td className="px-3 py-2.5">
                    <div className="flex h-10 w-14 items-center justify-center overflow-hidden border border-[var(--line)] bg-[#f8fafb]">
                      {item.logo ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={item.logo} alt="" className="max-h-full max-w-full object-contain p-1" />
                      ) : (
                        <span className="text-[10px] text-[var(--muted)]">없음</span>
                      )}
                    </div>
                  </td>
                  <td className="max-w-[16rem] truncate px-3 py-2.5 font-medium text-[var(--ink)]">
                    <button type="button" className="max-w-full truncate text-left hover:underline">{item.name || "(이름 없음)"}</button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
      </>
      )}

      {mode !== "list" && (
        <div data-admin-item-draft className="border border-[var(--navy)] bg-[#f8fafb] p-4 sm:p-5">
          <div className="mb-4 flex items-center justify-between gap-3">
            <h3 className="text-sm font-bold text-[var(--ink)]">
              {mode === "create" ? "고객사 등록" : "고객사 수정"}
            </h3>
            <button type="button" onClick={cancelForm} className="text-sm text-[var(--muted)] hover:underline">
              {ui.backToList}
            </button>
          </div>

          <Field
            label="고객사명"
            value={draft.name}
            onChange={(v) => setDraft((prev) => ({ ...prev, name: v }))}
          />

          <ImageAttach
            label="로고"
            hint="선택 사항 · JPG, PNG, WEBP"
            value={draft.logo}
            uploading={uploading}
            fit="contain"
            onFile={(file) => void uploadLogo(file)}
            onClear={() => setDraft((prev) => ({ ...prev, logo: "" }))}
          />

          {uploadError && <p className="text-sm text-red-600">{uploadError}</p>}

          <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
            {mode === "edit" && editingIndex !== null ? (
              <button type="button" onClick={() => removeItem(editingIndex)} className="text-sm text-red-600 hover:underline">
                삭제
              </button>
            ) : (
              <span />
            )}
            <div className="flex flex-wrap justify-end gap-2">
              <button type="button" onClick={cancelForm} className="btn border border-[var(--line)] bg-white text-sm">
                {ui.backToList}
              </button>
              <button
                type="button"
                onClick={saveForm}
                className="border border-[var(--navy)] bg-white px-4 py-2 text-sm text-[var(--navy)] hover:bg-[#f5f7f9]"
              >
                {mode === "create" ? ui.applyAdd : ui.applyEdit}
              </button>
            </div>
          </div>
        </div>
      )}
    </Panel>
    {pendingDelete !== null && (
      <ConfirmDialog
        title={ui.confirmTitle}
        message={ui.clientDeleteConfirm}
        confirmLabel={ui.confirmOk}
        cancelLabel={ui.confirmCancel}
        onConfirm={confirmRemove}
        onCancel={() => setPendingDelete(null)}
      />
    )}
    </>
  );
}

function emptyTeamMember(): TeamMember {
  return { name: "", role: "", bio: "", photo: "" };
}

function TeamEditor({
  ui,
  team,
  onChange,
}: {
  ui: AdminUi;
  team: {
    title: string;
    lead: string;
    ceo: TeamMember;
    members: TeamMember[];
  };
  onChange: (team: {
    title: string;
    lead: string;
    ceo: TeamMember;
    members: TeamMember[];
  }) => void;
}) {
  type EditTarget = { kind: "ceo" } | { kind: "member"; index: number };

  const [mode, setMode] = useState<"list" | "create" | "edit">("list");
  const [target, setTarget] = useState<EditTarget | null>(null);
  const [draft, setDraft] = useState<TeamMember>(emptyTeamMember);
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState("");
  const [pendingDelete, setPendingDelete] = useState<number | null>(null);

  function openCreate() {
    setMode("create");
    setTarget(null);
    setDraft(emptyTeamMember());
    setUploadError("");
  }

  function openEdit(next: EditTarget) {
    setMode("edit");
    setTarget(next);
    setDraft(next.kind === "ceo" ? { ...team.ceo } : { ...team.members[next.index] });
    setUploadError("");
  }

  function cancelForm() {
    setMode("list");
    setTarget(null);
    setDraft(emptyTeamMember());
    setUploadError("");
  }

  function saveForm() {
    if (mode === "create") {
      onChange({ ...team, members: [...team.members, draft] });
    } else if (mode === "edit" && target) {
      if (target.kind === "ceo") {
        onChange({ ...team, ceo: draft });
      } else {
        onChange({
          ...team,
          members: team.members.map((item, i) => (i === target.index ? draft : item)),
        });
      }
    }
    cancelForm();
  }

  function removeMember(index: number) {
    setPendingDelete(index);
  }

  function confirmRemoveMember() {
    if (pendingDelete === null) return;
    const index = pendingDelete;
    setPendingDelete(null);
    if (target?.kind === "member" && target.index === index) cancelForm();
    onChange({
      ...team,
      members: team.members.filter((_, i) => i !== index),
    });
  }

  async function uploadPhoto(file: File) {
    setUploadError("");
    setUploading(true);
    const body = new FormData();
    body.append("file", file);
    const res = await fetch("/api/upload", { method: "POST", body });
    setUploading(false);
    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      setUploadError(data.error || "업로드 실패");
      return;
    }
    const data = (await res.json()) as { url: string };
    setDraft((prev) => ({ ...prev, photo: data.url }));
  }

  const rows: { key: string; label: string; person: TeamMember; target: EditTarget; removable: boolean }[] = [
    { key: "ceo", label: "대표", person: team.ceo, target: { kind: "ceo" }, removable: false },
    ...team.members.map((person, index) => ({
      key: `m-${index}`,
      label: "팀원",
      person,
      target: { kind: "member" as const, index },
      removable: true,
    })),
  ];

  return (
    <>
    <Panel title={ui.team} hint={ui.teamHint}>
      <Field
        label={ui.sectionTitle}
        value={team.title}
        onChange={(v) => onChange({ ...team, title: v })}
      />
      <TextArea
        label={ui.intro}
        value={team.lead}
        onChange={(v) => onChange({ ...team, lead: v })}
      />

      {mode === "list" && (
      <>
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--line)] pt-4">
        <p className="text-sm text-[var(--muted)]">{ui.totalPeople(rows.length)}</p>
        <button
          type="button"
          onClick={openCreate}
          className="btn btn-primary text-sm"
          disabled={mode !== "list"}
        >
          {ui.register}
        </button>
      </div>

      <div className="overflow-x-auto border border-[var(--line)]">
        <table className="w-full min-w-[32rem] border-collapse text-sm">
          <thead>
            <tr className="border-b border-[var(--line)] bg-[#f5f7f9] text-left text-xs font-semibold text-[var(--muted)]">
              <th className="w-12 px-3 py-2.5 text-center">No</th>
              <th className="w-14 px-3 py-2.5">사진</th>
              <th className="w-16 px-3 py-2.5">구분</th>
              <th className="px-3 py-2.5">이름</th>
              <th className="hidden px-3 py-2.5 md:table-cell">직책</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row, index) => {
              return (
                <tr
                  key={row.key}
                  onClick={() => openEdit(row.target)}
                  className="cursor-pointer border-b border-[var(--line)] bg-white last:border-b-0 hover:bg-[#f7f6f3]"
                >
                  <td className="px-3 py-2.5 text-center text-[var(--muted)]">{index + 1}</td>
                  <td className="px-3 py-2.5">
                    <div className="h-10 w-10 overflow-hidden border border-[var(--line)] bg-[#f8fafb]">
                      {row.person.photo ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={row.person.photo} alt="" className="h-full w-full object-cover" />
                      ) : (
                        <div className="flex h-full items-center justify-center px-0.5 text-center text-[9px] leading-tight text-[var(--muted)]">
                          {ui.heroMediaMissing}
                        </div>
                      )}
                    </div>
                  </td>
                  <td className="px-3 py-2.5 text-[var(--muted)]">{row.label}</td>
                  <td className="max-w-[10rem] truncate px-3 py-2.5 font-medium text-[var(--ink)]">
                    <button type="button" className="max-w-full truncate text-left hover:underline">{row.person.name || "(이름 없음)"}</button>
                  </td>
                  <td className="hidden max-w-[12rem] truncate px-3 py-2.5 text-[var(--muted)] md:table-cell">
                    {row.person.role || "—"}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      </>
      )}

      {mode !== "list" && (
        <div data-admin-item-draft className="border border-[var(--navy)] bg-[#f8fafb] p-4 sm:p-5">
          <div className="mb-4 flex items-center justify-between gap-3">
            <h3 className="text-sm font-bold text-[var(--ink)]">
              {mode === "create"
                ? "팀원 등록"
                : target?.kind === "ceo"
                  ? "대표 수정"
                  : "팀원 수정"}
            </h3>
            <button type="button" onClick={cancelForm} className="text-sm text-[var(--muted)] hover:underline">
              {ui.backToList}
            </button>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <Field
              label="이름"
              value={draft.name}
              onChange={(v) => setDraft((prev) => ({ ...prev, name: v }))}
            />
            <Field
              label="직책"
              value={draft.role}
              onChange={(v) => setDraft((prev) => ({ ...prev, role: v }))}
            />
          </div>
          <TextArea
            label="소개"
            value={draft.bio}
            onChange={(v) => setDraft((prev) => ({ ...prev, bio: v }))}
          />

          <ImageAttach
            label="사진"
            hint="JPG, PNG, WEBP · 클릭하거나 버튼으로 첨부"
            value={draft.photo}
            uploading={uploading}
            fit="cover"
            onFile={(file) => void uploadPhoto(file)}
            onClear={() => setDraft((prev) => ({ ...prev, photo: "" }))}
          />

          {uploadError && <p className="text-sm text-red-600">{uploadError}</p>}

          <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
            {mode === "edit" && target?.kind === "member" ? (
              <button type="button" onClick={() => removeMember(target.index)} className="text-sm text-red-600 hover:underline">
                삭제
              </button>
            ) : (
              <span />
            )}
            <div className="flex flex-wrap justify-end gap-2">
              <button type="button" onClick={cancelForm} className="btn border border-[var(--line)] bg-white text-sm">
                {ui.backToList}
              </button>
              <button
                type="button"
                onClick={saveForm}
                className="border border-[var(--navy)] bg-white px-4 py-2 text-sm text-[var(--navy)] hover:bg-[#f5f7f9]"
              >
                {mode === "create" ? ui.applyAdd : ui.applyEdit}
              </button>
            </div>
          </div>
        </div>
      )}
    </Panel>
    {pendingDelete !== null && (
      <ConfirmDialog
        title={ui.confirmTitle}
        message={ui.teamDeleteConfirm}
        confirmLabel={ui.confirmOk}
        cancelLabel={ui.confirmCancel}
        onConfirm={confirmRemoveMember}
        onCancel={() => setPendingDelete(null)}
      />
    )}
    </>
  );
}

function CompanyProfileEditor({ ui, profile, onChange }: {
  ui: AdminUi;
  profile?: CompanyProfileFile;
  onChange: (profile?: CompanyProfileFile) => void;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");

  async function upload(file: File) {
    setError("");
    if (!/\.(pdf|pptx?|docx?)$/i.test(file.name) || !file.size || file.size > 40 * 1024 * 1024) {
      setError(ui.companyProfileFileError);
      return;
    }

    setUploading(true);
    try {
      const body = new FormData();
      body.append("file", file);
      const response = await fetch("/api/upload", { method: "POST", body });
      if (!response.ok) throw new Error(ui.companyProfileUploadError);
      const { url, fileName } = (await response.json()) as { url?: string; fileName?: string };
      if (!url || !/^\/uploads\/[\w-]+\.(pdf|pptx?|docx?)$/i.test(url)) {
        throw new Error(ui.companyProfileUploadError);
      }
      onChange({ url, name: fileName || file.name });
    } catch {
      setError(ui.companyProfileUploadError);
    } finally {
      setUploading(false);
    }
  }

  return (
    <EditorSection title={ui.companyProfileFile} description={ui.companyProfileFileHint}>
      <div className="space-y-3" data-admin-item-draft={uploading ? "" : undefined}>
        {profile && <a href={profile.url} target="_blank" rel="noreferrer" className="block break-all text-sm underline">{profile.name}</a>}
        <div className="flex flex-wrap gap-2">
          <button type="button" disabled={uploading} onClick={() => inputRef.current?.click()} className={styles.secondary}>
            {profile ? ui.companyProfileReplace : ui.companyProfileUpload}
          </button>
          {profile && (
            <button type="button" disabled={uploading} onClick={() => { setError(""); onChange(); }} className={styles.secondary}>
              {ui.delete}
            </button>
          )}
        </div>
        <input
          type="file"
          ref={inputRef}
          accept=".pdf,.ppt,.pptx,.doc,.docx"
          hidden
          onChange={(event) => {
            const file = event.currentTarget.files?.[0];
            event.currentTarget.value = "";
            if (file) void upload(file);
          }}
        />
        {uploading && <p role="status" className="text-sm text-[var(--muted)]">{ui.projectUploading}</p>}
        {error && <p role="alert" className="text-sm text-red-600">{error}</p>}
      </div>
    </EditorSection>
  );
}

function emptyCertificateItem(): CertificateItem {
  return { title: "", image: "" };
}

function CertificatesEditor({
  ui,
  locale,
  items,
  onChange,
}: {
  ui: AdminUi;
  locale: Locale;
  items: CertificateItem[];
  onChange: (items: CertificateItem[]) => void;
}) {
  const [mode, setMode] = useState<"list" | "create" | "edit">("list");
  const [editingIndex, setEditingIndex] = useState<number | null>(null);
  const [draft, setDraft] = useState<CertificateItem>(emptyCertificateItem);
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState("");
  const [pendingDelete, setPendingDelete] = useState<number | null>(null);
  const [preview, setPreview] = useState<CertificateItem | null>(null);
  const ko = locale === "ko";
  const fileLabel = ko ? "인증 파일" : "Certificate file";

  function openCreate() {
    setMode("create");
    setEditingIndex(null);
    setDraft(emptyCertificateItem());
    setUploadError("");
  }

  function openEdit(index: number) {
    setMode("edit");
    setEditingIndex(index);
    setDraft({ ...items[index] });
    setUploadError("");
  }

  function cancelForm() {
    setMode("list");
    setEditingIndex(null);
    setDraft(emptyCertificateItem());
    setUploadError("");
  }

  function saveForm() {
    if (mode === "create") {
      onChange([...items, draft]);
    } else if (mode === "edit" && editingIndex !== null) {
      onChange(items.map((item, i) => (i === editingIndex ? draft : item)));
    }
    cancelForm();
  }

  function confirmRemove() {
    if (pendingDelete === null) return;
    const index = pendingDelete;
    setPendingDelete(null);
    if (editingIndex === index) cancelForm();
    else if (editingIndex !== null && editingIndex > index) setEditingIndex(editingIndex - 1);
    onChange(items.filter((_, i) => i !== index));
  }

  function moveItem(index: number, direction: -1 | 1) {
    const next = index + direction;
    if (next < 0 || next >= items.length) return;
    const copy = [...items];
    const tmp = copy[index];
    copy[index] = copy[next];
    copy[next] = tmp;
    onChange(copy);
    if (editingIndex === index) setEditingIndex(next);
    else if (editingIndex === next) setEditingIndex(index);
  }

  async function uploadCertificate(file: File) {
    setUploadError("");
    if (!/\.(?:pdf|jpe?g|png|webp|gif)$/i.test(file.name)) {
      setUploadError(ko ? "PDF 또는 이미지 파일을 선택해 주세요." : "Select a PDF or image file.");
      return;
    }
    setUploading(true);
    try {
      const body = new FormData();
      body.append("file", file);
      const res = await fetch("/api/upload", { method: "POST", body });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.url) {
        throw new Error(data.error || (ko ? "파일을 업로드하지 못했습니다." : "File upload failed."));
      }
      setDraft((prev) => ({ ...prev, image: data.url }));
    } catch (error) {
      setUploadError(error instanceof Error ? error.message : (ko ? "업로드 실패" : "Upload failed"));
    } finally {
      setUploading(false);
    }
  }

  return (
    <>
      <Panel title={ui.certificates} hint={ui.certificatesHint}>
        {mode === "list" && (
        <>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-sm text-[var(--muted)]">{ui.total(items.length)}</p>
          <button
            type="button"
            onClick={openCreate}
            className="btn btn-primary text-sm"
            disabled={mode !== "list"}
          >
            {ui.register}
          </button>
        </div>

        <div className="overflow-x-auto border border-[var(--line)]">
          <table className="w-full min-w-[32rem] border-collapse text-sm">
            <thead>
              <tr className="border-b border-[var(--line)] bg-[#f5f7f9] text-left text-xs font-semibold text-[var(--muted)]">
                <th className="w-12 px-3 py-2.5 text-center">No</th>
                <th className="w-20 px-3 py-2.5">{fileLabel}</th>
                <th className="px-3 py-2.5">{ui.title}</th>
                <th className="w-40 px-3 py-2.5 text-right">{ui.manage}</th>
              </tr>
            </thead>
            <tbody>
              {items.length === 0 ? (
                <tr>
                  <td colSpan={4} className="px-4 py-10 text-center text-[var(--muted)]">
                    {ui.certificatesEmpty}
                  </td>
                </tr>
              ) : (
                items.map((item, index) => (
                  <tr
                    key={`${item.title}-${index}`}
                    onClick={() => openEdit(index)}
                    className="cursor-pointer border-b border-[var(--line)] bg-white last:border-b-0 hover:bg-[#f7f6f3]"
                  >
                    <td className="px-3 py-2.5 text-center text-[var(--muted)]">{index + 1}</td>
                    <td className="px-3 py-2.5">
                      <div className="h-12 w-16 overflow-hidden border border-[var(--line)] bg-[#f8fafb]">
                        {isCertificatePdf(item.image) ? (
                          <CertificateCover src={item.image} className="h-full w-full" />
                        ) : item.image ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img src={item.image} alt="" className="h-full w-full object-contain" />
                        ) : (
                          <div className="flex h-full items-center justify-center text-[10px] text-[var(--muted)]">
                            {ui.none}
                          </div>
                        )}
                      </div>
                    </td>
                    <td className="max-w-[16rem] truncate px-3 py-2.5 font-medium text-[var(--ink)]">
                      {item.title || ui.noTitle}
                    </td>
                    <td className="px-3 py-2.5" onClick={(event) => event.stopPropagation()}>
                      <div className="flex flex-wrap items-center justify-end gap-1">
                        <button
                          type="button"
                          onClick={() => moveItem(index, -1)}
                          disabled={index === 0 || mode !== "list"}
                          className="border border-[var(--line)] px-1.5 py-1 text-xs disabled:opacity-30"
                          aria-label="위로"
                        >
                          ↑
                        </button>
                        <button
                          type="button"
                          onClick={() => moveItem(index, 1)}
                          disabled={index === items.length - 1 || mode !== "list"}
                          className="border border-[var(--line)] px-1.5 py-1 text-xs disabled:opacity-30"
                          aria-label="아래로"
                        >
                          ↓
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
        </>
        )}

        {mode !== "list" && (
          <div data-admin-item-draft className="border border-[var(--navy)] bg-[#f8fafb] p-4 sm:p-5">
            <div className="mb-4 flex items-center justify-between gap-3">
              <h3 className="text-sm font-bold text-[var(--ink)]">
                {mode === "create" ? ui.certificatesCreate : ui.certificatesEdit}
              </h3>
              <button
                type="button"
                onClick={cancelForm}
                disabled={uploading}
                className="text-sm text-[var(--muted)] hover:underline"
              >
                {ui.backToList}
              </button>
            </div>

            <div className="grid gap-4 md:grid-cols-[200px_1fr]">
              <ImageAttach
                label={fileLabel}
                hint="PDF, JPG, PNG, WEBP, GIF"
                value={draft.image}
                uploading={uploading}
                allowPdf
                fit="contain"
                aspect="wide"
                onFile={(file) => void uploadCertificate(file)}
                onClear={() => setDraft((prev) => ({ ...prev, image: "" }))}
              />

              <div className="grid gap-3">
                <Field
                  label={ui.title}
                  value={draft.title}
                  onChange={(v) => setDraft((prev) => ({ ...prev, title: v }))}
                />
                <Field
                  label={ko ? "파일 URL" : "File URL"}
                  value={draft.image}
                  onChange={(v) => setDraft((prev) => ({ ...prev, image: v }))}
                />
                {uploadError && <p className="text-sm text-red-600">{uploadError}</p>}
                {certificateSource(draft.image) && (
                  <button type="button" className="w-fit text-sm underline underline-offset-4" onClick={() => setPreview(draft)}>
                    {ui.preview}
                  </button>
                )}
                <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                  {mode === "edit" && editingIndex !== null ? (
                    <button type="button" onClick={() => setPendingDelete(editingIndex)} className="text-sm text-red-600 hover:underline">
                      {ui.delete}
                    </button>
                  ) : (
                    <span />
                  )}
                  <div className="flex flex-wrap justify-end gap-2">
                    <button type="button" onClick={cancelForm} disabled={uploading} className="btn border border-[var(--line)] bg-white text-sm">
                      {ui.backToList}
                    </button>
                    <button
                      type="button"
                      onClick={saveForm}
                      disabled={uploading}
                      className="border border-[var(--navy)] bg-white px-4 py-2 text-sm text-[var(--navy)] hover:bg-[#f5f7f9]"
                    >
                      {mode === "create" ? ui.applyAdd : ui.applyEdit}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </Panel>

      {preview && <CertificatePreview src={preview.image} title={preview.title || fileLabel} locale={locale} onClose={() => setPreview(null)} />}
      {pendingDelete !== null && (
        <ConfirmDialog
          title={ui.confirmTitle}
          message={ui.certificatesDeleteConfirm}
          confirmLabel={ui.confirmOk}
          cancelLabel={ui.confirmCancel}
          onConfirm={confirmRemove}
          onCancel={() => setPendingDelete(null)}
        />
      )}
    </>
  );
}

function emptyGalleryItem(): GalleryItem {
  return { id: `g-${Date.now()}`, title: "", image: "", caption: "" };
}

function GalleryEditor({
  ui,
  gallery,
  onChange,
}: {
  ui: AdminUi;
  gallery: { title: string; lead: string; items: GalleryItem[] };
  onChange: (gallery: { title: string; lead: string; items: GalleryItem[] }) => void;
}) {
  const [mode, setMode] = useState<"list" | "create" | "edit">("list");
  const [editingIndex, setEditingIndex] = useState<number | null>(null);
  const [draft, setDraft] = useState<GalleryItem>(emptyGalleryItem);
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState("");
  const [pendingDelete, setPendingDelete] = useState<number | null>(null);
  const [imageMode, setImageMode] = useState<"file" | "url">("file");

  function openCreate() {
    setMode("create");
    setEditingIndex(null);
    setDraft(emptyGalleryItem());
    setImageMode("file");
    setUploadError("");
  }

  function openEdit(index: number) {
    setMode("edit");
    setEditingIndex(index);
    setDraft({ ...gallery.items[index] });
    setImageMode(gallery.items[index].image.startsWith("http") ? "url" : "file");
    setUploadError("");
  }

  function cancelForm() {
    setMode("list");
    setEditingIndex(null);
    setDraft(emptyGalleryItem());
    setUploadError("");
  }

  function saveForm() {
    if (mode === "create") {
      onChange({ ...gallery, items: [...gallery.items, draft] });
    } else if (mode === "edit" && editingIndex !== null) {
      onChange({
        ...gallery,
        items: gallery.items.map((item, i) => (i === editingIndex ? draft : item)),
      });
    }
    cancelForm();
  }

  function removeItem(index: number) {
    setPendingDelete(index);
  }

  function confirmRemoveGallery() {
    if (pendingDelete === null) return;
    const index = pendingDelete;
    setPendingDelete(null);
    if (editingIndex === index) cancelForm();
    else if (editingIndex !== null && editingIndex > index) setEditingIndex(editingIndex - 1);
    onChange({
      ...gallery,
      items: gallery.items.filter((_, i) => i !== index),
    });
  }

  function moveItem(index: number, direction: -1 | 1) {
    const next = index + direction;
    if (next < 0 || next >= gallery.items.length) return;
    const copy = [...gallery.items];
    const tmp = copy[index];
    copy[index] = copy[next];
    copy[next] = tmp;
    onChange({ ...gallery, items: copy });
    if (editingIndex === index) setEditingIndex(next);
    else if (editingIndex === next) setEditingIndex(index);
  }

  async function uploadImage(file: File) {
    setUploadError("");
    setUploading(true);
    const body = new FormData();
    body.append("file", file);
    const res = await fetch("/api/upload", { method: "POST", body });
    setUploading(false);
    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      setUploadError(data.error || "업로드 실패");
      return;
    }
    const data = (await res.json()) as { url: string };
    setDraft((prev) => ({ ...prev, image: data.url }));
  }

  return (
    <>
    <Panel
      title={ui.gallery}
      hint={ui.galleryHint}
    >
      <Field
        label="섹션 제목"
        value={gallery.title}
        onChange={(v) => onChange({ ...gallery, title: v })}
      />
      <TextArea
        label="소개 문구"
        value={gallery.lead}
        onChange={(v) => onChange({ ...gallery, lead: v })}
      />

      {mode === "list" && (
      <>
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--line)] pt-4">
        <p className="text-sm text-[var(--muted)]">총 {gallery.items.length}건</p>
        <button
          type="button"
          onClick={openCreate}
          className="btn btn-primary text-sm"
          disabled={mode !== "list"}
        >
          등록
        </button>
      </div>

      <div className="overflow-x-auto border border-[var(--line)]">
        <table className="w-full min-w-[36rem] border-collapse text-sm">
          <thead>
            <tr className="border-b border-[var(--line)] bg-[#f5f7f9] text-left text-xs font-semibold text-[var(--muted)]">
              <th className="w-12 px-3 py-2.5 text-center">No</th>
              <th className="w-20 px-3 py-2.5">이미지</th>
              <th className="px-3 py-2.5">제목</th>
              <th className="hidden px-3 py-2.5 md:table-cell">설명</th>
              <th className="w-40 px-3 py-2.5 text-right">관리</th>
            </tr>
          </thead>
          <tbody>
            {gallery.items.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-4 py-10 text-center text-[var(--muted)]">
                  등록된 사진이 없습니다. 등록 버튼으로 추가하세요.
                </td>
              </tr>
            ) : (
              gallery.items.map((item, index) => (
                <tr
                  key={item.id}
                  onClick={() => openEdit(index)}
                  className="cursor-pointer border-b border-[var(--line)] bg-white last:border-b-0 hover:bg-[#f7f6f3]"
                >
                  <td className="px-3 py-2.5 text-center text-[var(--muted)]">{index + 1}</td>
                  <td className="px-3 py-2.5">
                    <div className="h-12 w-16 overflow-hidden border border-[var(--line)] bg-[#f8fafb]">
                      {item.image ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={item.image} alt="" className="h-full w-full object-cover" />
                      ) : (
                        <div className="flex h-full items-center justify-center px-1 text-center text-[10px] leading-tight text-[var(--muted)]">
                          {ui.heroMediaMissing}
                        </div>
                      )}
                    </div>
                  </td>
                  <td className="max-w-[12rem] truncate px-3 py-2.5 font-medium text-[var(--ink)]">
                    <button type="button" className="max-w-full truncate text-left hover:underline">{item.title || "(제목 없음)"}</button>
                  </td>
                  <td className="hidden max-w-[16rem] truncate px-3 py-2.5 text-[var(--muted)] md:table-cell">
                    {item.caption || "—"}
                  </td>
                  <td className="px-3 py-2.5" onClick={(event) => event.stopPropagation()}>
                    <div className="flex flex-wrap items-center justify-end gap-1">
                      <button
                        type="button"
                        onClick={() => moveItem(index, -1)}
                        disabled={index === 0 || mode !== "list"}
                        className="border border-[var(--line)] px-1.5 py-1 text-xs disabled:opacity-30"
                        aria-label="위로"
                      >
                        ↑
                      </button>
                      <button
                        type="button"
                        onClick={() => moveItem(index, 1)}
                        disabled={index === gallery.items.length - 1 || mode !== "list"}
                        className="border border-[var(--line)] px-1.5 py-1 text-xs disabled:opacity-30"
                        aria-label="아래로"
                      >
                        ↓
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
      </>
      )}

      {mode !== "list" && (
        <div data-admin-item-draft className="border border-[var(--navy)] bg-[#f8fafb] p-4 sm:p-5">
          <div className="mb-4 flex items-center justify-between gap-3">
            <h3 className="text-sm font-bold text-[var(--ink)]">
              {mode === "create" ? "사진 등록" : "사진 수정"}
            </h3>
            <button type="button" onClick={cancelForm} className="text-sm text-[var(--muted)] hover:underline">
              {ui.backToList}
            </button>
          </div>

          <div className="grid gap-4 md:grid-cols-[200px_1fr]">
            {imageMode === "file" ? (
            <ImageAttach
              label="이미지"
              hint={ui.galleryFileHint}
              value={draft.image}
              uploading={uploading}
              fit="cover"
              aspect="wide"
              onFile={(file) => void uploadImage(file)}
              onClear={() => setDraft((prev) => ({ ...prev, image: "" }))}
            />
            ) : (
              <div className="flex h-28 items-center justify-center border border-dashed border-[var(--line)] bg-white text-xs text-[var(--muted)]">
                {draft.image ? draft.image : ui.heroMediaMissing}
              </div>
            )}

            <div className="grid gap-3">
              <div className="flex border border-[var(--line)] bg-white text-xs">
                <button
                  type="button"
                  onClick={() => setImageMode("file")}
                  className={`flex-1 px-2 py-1.5 ${imageMode === "file" ? "bg-[var(--ink)] text-white" : "text-[var(--muted)]"}`}
                >
                  {ui.heroMediaFile}
                </button>
                <button
                  type="button"
                  onClick={() => setImageMode("url")}
                  className={`flex-1 px-2 py-1.5 ${imageMode === "url" ? "bg-[var(--ink)] text-white" : "text-[var(--muted)]"}`}
                >
                  {ui.heroMediaLink}
                </button>
              </div>
              <Field
                label="제목"
                value={draft.title}
                onChange={(v) => setDraft((prev) => ({ ...prev, title: v }))}
              />
              <Field
                label="설명"
                value={draft.caption}
                onChange={(v) => setDraft((prev) => ({ ...prev, caption: v }))}
              />
              {imageMode === "url" ? (
                <Field
                  label={ui.heroMediaLink}
                  value={draft.image}
                  onChange={(v) => setDraft((prev) => ({ ...prev, image: v }))}
                />
              ) : (
                <p className="text-xs text-[var(--muted)]">{ui.galleryFileHint}</p>
              )}
              {uploadError && <p className="text-sm text-red-600">{uploadError}</p>}
              <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                {mode === "edit" && editingIndex !== null ? (
                  <button type="button" onClick={() => removeItem(editingIndex)} className="text-sm text-red-600 hover:underline">
                    삭제
                  </button>
                ) : (
                  <span />
                )}
                <div className="flex flex-wrap justify-end gap-2">
                  <button type="button" onClick={cancelForm} className="btn border border-[var(--line)] bg-white text-sm">
                    {ui.backToList}
                  </button>
                  <button
                    type="button"
                    onClick={saveForm}
                    className="border border-[var(--navy)] bg-white px-4 py-2 text-sm text-[var(--navy)] hover:bg-[#f5f7f9]"
                  >
                    {mode === "create" ? ui.applyAdd : ui.applyEdit}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </Panel>
    {pendingDelete !== null && (
      <ConfirmDialog
        title={ui.confirmTitle}
        message={ui.galleryDeleteConfirm}
        confirmLabel={ui.confirmOk}
        cancelLabel={ui.confirmCancel}
        onConfirm={confirmRemoveGallery}
        onCancel={() => setPendingDelete(null)}
      />
    )}
    </>
  );
}

function ImageAttach({
  label,
  hint,
  value,
  uploading,
  allowPdf = false,
  fit = "cover",
  aspect = "square",
  onFile,
  onClear,
}: {
  label: string;
  hint?: string;
  value: string;
  uploading?: boolean;
  allowPdf?: boolean;
  fit?: "cover" | "contain";
  aspect?: "square" | "wide";
  onFile: (file: File) => void;
  onClear?: () => void;
}) {
  const inputRef = useRef<HTMLInputElement>(null);

  function openPicker() {
    if (uploading) return;
    inputRef.current?.click();
  }

  return (
    <div className="grid gap-2">
      <div className="flex items-baseline justify-between gap-2">
        <p className="text-sm font-medium text-[var(--ink)]">{label}</p>
        {hint ? <p className="text-xs text-[var(--muted)]">{hint}</p> : null}
      </div>

      <div
        className={`flex flex-wrap items-stretch gap-3 ${
          aspect === "wide" ? "flex-col" : ""
        }`}
      >
        <button
          type="button"
          onClick={openPicker}
          disabled={uploading}
          className={`group relative overflow-hidden border border-dashed border-[var(--line)] bg-white text-left transition hover:border-[var(--navy)] hover:bg-[#f5f8fb] disabled:opacity-60 ${
            aspect === "wide" ? "aspect-[4/3] w-full" : "h-24 w-24 shrink-0"
          }`}
          aria-label={value ? `${label} 변경` : `${label} 첨부`}
        >
          {allowPdf && isCertificatePdf(value) ? (
            <CertificateCover src={value} className="h-full w-full" />
          ) : value ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={value}
              alt=""
              className={`h-full w-full ${fit === "contain" ? "object-contain p-2" : "object-cover"}`}
            />
          ) : (
            <span className="flex h-full w-full flex-col items-center justify-center gap-1 px-2 text-center text-[var(--muted)]">
              <span className="text-lg leading-none text-[var(--navy)]" aria-hidden>
                +
              </span>
              <span className="text-[11px] font-medium">{allowPdf ? "파일 첨부" : "사진 첨부"}</span>
            </span>
          )}
          {uploading ? (
            <span className="absolute inset-0 flex items-center justify-center bg-white/80 text-xs font-medium text-[var(--ink)]">
              업로드 중…
            </span>
          ) : null}
        </button>

        <div className="flex min-w-0 flex-1 flex-col justify-center gap-2">
          <button
            type="button"
            onClick={openPicker}
            disabled={uploading}
            className="btn btn-primary w-full max-w-[14rem] text-sm disabled:opacity-60"
          >
            {uploading ? "업로드 중…" : allowPdf ? (value ? "파일 변경" : "파일 선택") : value ? "사진 변경" : "사진 선택"}
          </button>
          {value && onClear ? (
            <button
              type="button"
              onClick={onClear}
              disabled={uploading}
              className="w-full max-w-[14rem] border border-[var(--line)] bg-white px-3 py-2 text-sm text-[var(--muted)] hover:text-red-600 disabled:opacity-60"
            >
              {allowPdf ? "파일 삭제" : "사진 삭제"}
            </button>
          ) : null}
          <p className="text-xs text-[var(--muted)]">미리보기 영역을 눌러도 파일을 선택할 수 있습니다.</p>
        </div>
      </div>

      <input
        ref={inputRef}
        type="file"
        accept={allowPdf ? ".pdf,application/pdf,image/png,image/jpeg,image/webp,image/gif" : "image/png,image/jpeg,image/webp,image/gif"}
        className="sr-only"
        tabIndex={-1}
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (file) onFile(file);
          e.target.value = "";
        }}
      />
    </div>
  );
}

function Panel({
  title,
  hint,
  children,
}: {
  title: string;
  hint?: string;
  children: ReactNode;
}) {
  return (
    <section className={styles.panel}>
      <div className="mb-5">
        <h2 className="font-display text-base font-bold sm:text-lg">{title}</h2>
        {hint && <p className="mt-1 text-sm text-[var(--muted)]">{hint}</p>}
      </div>
      <div className="grid gap-4">{children}</div>
    </section>
  );
}
