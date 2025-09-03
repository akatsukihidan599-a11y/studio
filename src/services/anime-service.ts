'use server';

/**
 * @fileOverview A service for interacting with anime data.
 *
 * - getAnimeRecommendations - A function that retrieves anime recommendations using an AI flow.
 */

import type { Anime } from '@/lib/types';
import { animeList } from '@/lib/anime-data';
import { filterAnimeRecommendations } from '@/ai/flows/filter-anime-recommendations';

export async function getAnimeRecommendations(genre: string, ageRating: string): Promise<Anime[]> {
  
  const recommendations = await filterAnimeRecommendations({
    genre,
    ageRating,
    animeList,
  });
  
  return recommendations;
}
