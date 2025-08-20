// lib/canonical.ts
export function getCanonicalUrl(path: string = "") {
    const baseUrl =
      process.env.NEXT_PUBLIC_SITE_URL || "https://www.sdcampus.com"; // your main domain
    return `${baseUrl}${path.startsWith("/") ? path : `/${path}`}`;
}
  