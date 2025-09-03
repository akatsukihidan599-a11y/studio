'use server';

/**
 * @fileOverview A service for interacting with anime data.
 *
 * - getAnimeRecommendations - A function that retrieves anime recommendations by filtering the local data.
 */

import type { Anime } from '@/lib/types';
import { animeList } from '@/lib/anime-data';

export async function getAnimeRecommendations(genre: string, ageRating: string): Promise<Anime[]> {
  
  const recommendations = animeList
    .filter(anime => anime.genre === genre && anime.ageRating === ageRating)
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 3);
  
  return recommendations;
}
