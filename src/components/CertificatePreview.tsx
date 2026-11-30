"use client";

import { useEffect, useId, useRef } from "react";
import { certificateSource, isCertificatePdf } from "@/lib/certificates";
import type { Locale } from "@/lib/types";

export function CertificatePreview({ src, title, locale, onClose }: {
  src: string;
  title: string;
  locale: Locale;
  onClose: () => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const source = certificateSource(src);
  const pdf = isCertificatePdf(source);
  const ko = locale === "ko";

  useEffect(() => {
    const element = dialog.current;
    if (element && !element.open) element.showModal();
  }, []);

  return (
    <dialog ref={dialog} aria-labelledby={titleId} onClose={onClose} className="m-auto max-h-[90dvh] w-[min(94vw,62rem)] max-w-none overflow-auto bg-white p-0 text-[var(--ink)] backdrop:bg-black/60">
      <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 sm:px-6">
        <h2 id={titleId} className="min-w-0 text-base font-semibold">{title}</h2>
        <div className="flex flex-wrap gap-3 text-sm">
          {source && <a href={source} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center underline underline-offset-4">{ko ? "새 탭에서 열기" : "Open in new tab"}</a>}
          <button type="button" className="min-h-11 px-2 underline underline-offset-4" onClick={() => dialog.current?.close()}>{ko ? "닫기" : "Close"}</button>
        </div>
      </div>
      {pdf && source.startsWith("/") ? (
        <iframe title={title} src={source} className="block h-[68dvh] w-full border-0 bg-[#f5f6f5]" />
      ) : pdf ? (
        <p className="px-4 pb-5 sm:px-6">{ko ? "외부 PDF는 새 탭에서 열 수 있습니다." : "Open the external PDF in a new tab."}</p>
      ) : source ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={source} alt={title} className="block max-h-[70dvh] w-full bg-[#f5f6f5] object-contain" />
      ) : null}
    </dialog>
  );
}
