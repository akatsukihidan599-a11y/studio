
/**
 * @fileOverview A service for interacting with the Jikan API (MyAnimeList).
 *
 * - searchAnime - A function that fetches anime from the Jikan API based on a search query.
 */
import type { JikanAnime, JikanResponse } from '@/lib/types';

export async function searchAnime(query: string): Promise<JikanAnime[]> {
  const encodedQuery = encodeURIComponent(query);
  const url = `https://api.jikan.moe/v4/anime?q=${encodedQuery}&sfw`;
  
  try {
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(`Jikan API responded with status: ${response.status}`);
    }

    const data: JikanResponse = await response.json();
    return data.data || [];
  } catch (error) {
    console.error("Error fetching from Jikan API:", error);
    throw error;
  }
}
