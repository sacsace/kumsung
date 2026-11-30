"use client";

import { useEffect, useRef } from "react";
import { certificateSource, isCertificatePdf } from "@/lib/certificates";

function PdfCover({ src }: { src: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let active = true;
    let loadingTask: ReturnType<typeof import("pdfjs-dist").getDocument> | undefined;
    let renderTask: ReturnType<import("pdfjs-dist").PDFPageProxy["render"]> | undefined;

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();

      void (async () => {
        const { getDocument, GlobalWorkerOptions } = await import("pdfjs-dist");
        if (!active) return;

        GlobalWorkerOptions.workerSrc = new URL("pdfjs-dist/build/pdf.worker.min.mjs", import.meta.url).toString();
        loadingTask = getDocument({ url: src, useWasm: false });
        const document = await loadingTask.promise;
        const page = await document.getPage(1);
        if (!active) return;

        const original = page.getViewport({ scale: 1 });
        const viewport = page.getViewport({ scale: 1000 / Math.max(original.width, original.height) });
        canvas.width = Math.ceil(viewport.width);
        canvas.height = Math.ceil(viewport.height);
        renderTask = page.render({ canvas, viewport });
        await renderTask.promise;
        if (active) canvas.style.visibility = "visible";
      })().catch(() => {
        // The PDF badge stays visible if the cover cannot be rendered.
      }).finally(() => {
        void loadingTask?.destroy().catch(() => {});
        loadingTask = undefined;
      });
    });
    observer.observe(canvas);

    return () => {
      active = false;
      observer.disconnect();
      renderTask?.cancel();
      void loadingTask?.destroy().catch(() => {});
      loadingTask = undefined;
    };
  }, [src]);

  return (
    <>
      <span className="text-xs font-medium text-[var(--muted)]">PDF</span>
      <canvas ref={canvasRef} className="invisible absolute inset-0 h-full w-full object-contain" />
    </>
  );
}

export function CertificateCover({ src, className }: { src?: string; className: string }) {
  const source = certificateSource(src);
  if (!source) return null;

  return (
    <span aria-hidden="true" className={`relative grid place-items-center overflow-hidden bg-[#f5f5f3] ${className}`}>
      {isCertificatePdf(source) ? <PdfCover key={source} src={source} /> : (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={source} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-contain" />
      )}
    </span>
  );
}
