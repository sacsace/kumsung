import { promises as fs } from "fs";
import path from "path";
import { NextResponse } from "next/server";
import { resolveUploadPathWithFallback } from "@/lib/storage";

export const runtime = "nodejs";

const MIME: Record<string, string> = {
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
  ".gif": "image/gif",
  ".mp4": "video/mp4",
  ".webm": "video/webm",
  ".pdf": "application/pdf",
  ".ppt": "application/vnd.ms-powerpoint",
  ".pptx": "application/vnd.openxmlformats-officedocument.presentationml.presentation",
  ".doc": "application/msword",
  ".docx":
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  ".xls": "application/vnd.ms-excel",
  ".xlsx":
    "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
};

type RouteContext = { params: Promise<{ path: string[] }> };

async function readFirstExisting(paths: Array<string | null>) {
  for (const filePath of paths) {
    if (!filePath) continue;
    try {
      const data = await fs.readFile(filePath);
      return { data, filePath };
    } catch {
      // try next
    }
  }
  return null;
}

export async function GET(request: Request, context: RouteContext) {
  const parts = (await context.params).path || [];
  if (!parts.length) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  const { runtime, seed } = resolveUploadPathWithFallback(parts);
  const hit = await readFirstExisting([runtime, seed]);
  if (!hit) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  const ext = path.extname(hit.filePath).toLowerCase();
  const contentType = MIME[ext] || "application/octet-stream";
  const url = new URL(request.url);
  const download = url.searchParams.get("download");
  const headers: Record<string, string> = {
    "Content-Type": contentType,
    "Cache-Control": "public, max-age=31536000, immutable",
  };
  if (download) {
    const safeName = download.trim().slice(0, 180) || path.basename(hit.filePath);
    headers["Content-Disposition"] =
      `attachment; filename*=UTF-8''${encodeURIComponent(safeName)}`;
  }

  if (contentType.startsWith("video/")) {
    const size = hit.data.length;
    headers["Accept-Ranges"] = "bytes";
    const range = request.headers.get("range")?.match(/^bytes=(\d*)-(\d*)$/);
    if (range && (range[1] || range[2])) {
      const start = range[1] ? Number(range[1]) : Math.max(0, size - Number(range[2]));
      const end = range[1] && range[2] ? Math.min(Number(range[2]), size - 1) : size - 1;
      if (start > end) {
        headers["Content-Range"] = `bytes */${size}`;
        return new NextResponse(null, { status: 416, headers });
      }
      headers["Content-Range"] = `bytes ${start}-${end}/${size}`;
      return new NextResponse(hit.data.subarray(start, end + 1), { status: 206, headers });
    }
  }

  return new NextResponse(hit.data, { headers });
}
