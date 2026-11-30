"use client";

import Image from "next/image";
import { LanguageProvider, useLanguage } from "@/components/LanguageProvider";
import { PageIntro } from "@/components/PageIntro";
import { SiteFrame } from "@/components/SiteFrame";
import { OpenApplicationCta } from "@/components/OpenApplicationCta";
import type { SiteContent } from "@/lib/types";

const portraitFraming: Record<string, string> = {
  "/images/team/balraj.jpg": "translateY(-1%) scale(1.05)",
  "/images/team/sathish.jpg": "scale(1.58)",
  "/images/team/andrew.jpg": "translateY(-9%) scale(1.13)",
  "/images/team/vijay.jpg": "translateY(-4.5%) scale(1.05)",
  "/images/team/vallarasu.jpg": "translateY(-3%) scale(1.06)",
};

function TeamPortrait({ photo }: { photo?: string }) {
  if (!photo?.trim()) return null;
  return (
    <div className="relative mb-4 aspect-[3/4] w-full max-w-40 overflow-hidden rounded-xl bg-[#f2f1ed]">
      <Image
        src={photo}
        alt=""
        fill
        unoptimized
        className="origin-top object-cover"
        style={{
          filter: "grayscale(1) url(#team-photo-sharpen) contrast(1.055)",
          transform: portraitFraming[photo],
        }}
      />
    </div>
  );
}

function TeamSections() {
  const { content, t } = useLanguage();
  const team = content.team;
  const ceo = team?.ceo;
  const members = (team?.members || []).filter((m) => m.name?.trim());
  const hasCeo = Boolean(ceo?.name?.trim());
  const ceoRole = ceo?.role?.trim();
  const showCeoRole = ceoRole && !["대표", "director", "ceo"].includes(ceoRole.toLowerCase());
  const hasAnyone = hasCeo || members.length > 0;

  return (
    <SiteFrame>
        <svg className="pointer-events-none absolute size-0" aria-hidden="true">
          <defs>
            <filter id="team-photo-sharpen" colorInterpolationFilters="sRGB">
              <feConvolveMatrix order="3" kernelMatrix="0 -.1 0 -.1 1.4 -.1 0 -.1 0" edgeMode="duplicate" preserveAlpha="true" />
            </filter>
          </defs>
        </svg>
        <PageIntro
          eyebrow={t.teamLabel}
          title={team?.title || t.teamTitle}
          lead={team?.lead || t.teamLead}
        />

        <section className="section bg-white text-[var(--ink)]">
          <div className="container space-y-14">
            <p className="max-w-2xl leading-relaxed text-[var(--muted)]">{t.teamCollaboration}</p>
            {!hasAnyone ? (
              <p className="text-[var(--muted)]">{t.teamEmpty}</p>
            ) : null}

            {hasCeo && ceo ? (
              <article className="border-b border-[var(--line)] pb-10">
                <TeamPortrait photo={ceo.photo} />
                <div>
                  <p className="text-xs font-medium tracking-[0.12em] text-[var(--steel)]">
                    {t.teamCeoLabel}
                  </p>
                  <h2 className="mt-2 font-display text-xl font-medium tracking-tight md:text-2xl">
                    {ceo.name}
                  </h2>
                  {showCeoRole ? (
                    <p className="mt-2 text-sm font-normal text-[var(--navy)]">{ceoRole}</p>
                  ) : null}
                  {ceo.bio ? (
                    <p className="mt-4 max-w-2xl text-[0.95rem] font-normal leading-relaxed text-[var(--muted)] whitespace-pre-line text-justify">
                      {ceo.bio}
                    </p>
                  ) : null}
                </div>
              </article>
            ) : null}

            {members.length > 0 ? (
              <div>
                {hasCeo ? (
                  <h2 className="font-display text-lg font-medium tracking-tight md:text-xl">
                    {t.teamMembersLabel}
                  </h2>
                ) : null}
                <div
                  className={`grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 ${hasCeo ? "mt-6" : ""}`}
                >
                  {members.map((member, index) => (
                    <article key={`${member.name}-${index}`} className="border-t border-[var(--line)] pt-4">
                      <TeamPortrait photo={member.photo} />
                      <div>
                        <h3 className="font-display text-base font-medium tracking-tight">
                          {member.name}
                        </h3>
                        {member.role ? (
                          <p className="mt-1 text-sm font-normal text-[var(--navy)]">{member.role}</p>
                        ) : null}
                        {member.bio ? (
                          <p className="mt-1.5 text-xs font-normal leading-relaxed text-[var(--muted)] whitespace-pre-line">
                            {member.bio}
                          </p>
                        ) : null}
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            ) : null}
          </div>
        </section>

        <OpenApplicationCta />
    </SiteFrame>
  );
}

export function TeamPage({
  content,
  initialLocale,
}: {
  content: SiteContent;
  initialLocale?: "ko" | "en";
}) {
  return (
    <LanguageProvider siteContent={content} initialLocale={initialLocale}>
      <TeamSections />
    </LanguageProvider>
  );
}
