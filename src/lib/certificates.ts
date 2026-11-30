export function isCertificatePdf(src?: string) {
  return /\.pdf(?:[?#]|$)/i.test(src?.trim() ?? "");
}

export function certificateSource(src?: string) {
  const value = src?.trim() ?? "";
  if (value.startsWith("/") && !value.startsWith("//") && !value.includes("\\")) return value;
  if (/^https?:\/\//i.test(value)) return value;
  return "";
}
