
export function getYouTubeId(url: string | null): string | null {
  if (!url) return null;

  try {
    // Handle direct ID case
    if (url.length === 11 && !url.includes('/') && !url.includes('=')) {
      return url;
    }

    // Handle standard URLs
    const standardMatch = url.match(
      /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/
    );
    if (standardMatch?.[2]?.length === 11) return standardMatch[2];

    // Handle youtu.be short links
    const shortMatch = url.match(/youtu.be\/([^#&?]*)/);
    if (shortMatch?.[1]?.length === 11) return shortMatch[1];

    // Handle embed links
    const embedMatch = url.match(/embed\/([^#&?]*)/);
    if (embedMatch?.[1]?.length === 11) return embedMatch[1];

    return null;
  } catch {
    return null;
  }
}