const DATE_FORMAT = new Intl.DateTimeFormat("fr-FR", { dateStyle: "long", timeZone: "UTC" });

// "2026-12-15" -> "15 décembre 2026". Dates are calendar dates: read them as UTC so that the
// server's time zone can never move them by a day.
export function formatDate(isoDate: string): string {
  return DATE_FORMAT.format(new Date(`${isoDate}T00:00:00Z`));
}

export function imageMimeType(file: string): string {
  const extension = file.slice(file.lastIndexOf(".") + 1).toLowerCase();
  if (extension === "png") return "image/png";
  if (extension === "webp") return "image/webp";
  if (extension === "avif") return "image/avif";
  return "image/jpeg";
}