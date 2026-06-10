export interface ParsedEpisode {
  episode_id: string;
  anime_slug: string;
  title: string;
  title_en: string;
  title_native: string;
  episode_number: number;
  url: string;
  announced_at: string;
}

/**
 * Parse a Discord announcement message into structured episode data.
 *
 * Expected input format:
 *   @everyone **Hidarikiki no Eren Episode 10**
 *   Eren the Southpaw, 左ききのエレン
 *   https://154.26.137.28/hidarikiki-no-eren-episode-10/
 *
 * Returns null if the message doesn't match the expected format.
 */
export function parseMessage(
  content: string,
  createdAt: Date,
): ParsedEpisode | null {
  const lines = content.trim().split("\n");
  if (lines.length < 3) return null;

  const titleLine = lines[0].trim();
  const secondLine = lines[1].trim();
  const urlLine = lines[2].trim();

  // Extract title from bold markdown: **Title**
  const titleMatch = titleLine.match(/\*\*(.+?)\*\*/);
  if (!titleMatch) return null;

  const fullTitle = titleMatch[1]; // e.g. "Hidarikiki no Eren Episode 10"

  // Extract episode number
  const episodeMatch = fullTitle.match(/Episode\s+(\d+)/i);
  if (!episodeMatch) return null;

  const episodeNumber = parseInt(episodeMatch[1], 10);
  const title = fullTitle.replace(/\s*Episode\s+\d+/i, "").trim();

  // Validate URL
  const urlPattern = /https?:\/\/[^\s]+/;
  const urlMatch = urlLine.match(urlPattern);
  if (!urlMatch) return null;

  const url = urlMatch[0];

  // Parse episode_id from URL pathname
  let pathname: string;
  try {
    pathname = new URL(url).pathname;
  } catch {
    return null;
  }

  // Ensure leading and trailing slash
  const episodeId = pathname.endsWith("/") ? pathname : pathname + "/";

  // Derive anime_slug by stripping -episode-{N}/ suffix
  const animeSlugMatch = episodeId.match(/^(.+?)-episode-\d+\/$/);
  if (!animeSlugMatch) return null;

  const animeSlug = animeSlugMatch[1] + "/";

  // Split second line into title_en and title_native
  // Use lastIndexOf(',') to safely handle commas in titles
  const lastCommaIndex = secondLine.lastIndexOf(",");
  let titleEn: string;
  let titleNative: string;

  if (lastCommaIndex === -1) {
    // No comma — treat the whole line as title_en
    titleEn = secondLine;
    titleNative = "";
  } else {
    titleEn = secondLine.substring(0, lastCommaIndex).trim();
    titleNative = secondLine.substring(lastCommaIndex + 1).trim();
  }

  return {
    episode_id: episodeId,
    anime_slug: animeSlug,
    title,
    title_en: titleEn,
    title_native: titleNative,
    episode_number: episodeNumber,
    url,
    announced_at: createdAt.toISOString(),
  };
}
