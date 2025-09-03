
'use server';

/**
 * @fileOverview Filters anime recommendations based on genre and age rating.
 *
 * - filterAnimeRecommendations - A function that filters anime recommendations.
 * - FilterAnimeRecommendationsInput - The input type for the filterAnimeRecommendations function.
 * - FilterAnimeRecommendationsOutput - The return type for the filterAnimeRecommendations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import type { Anime } from '@/lib/types';
import { animeList } from '@/lib/anime-data';

const AnimeSchema = z.object({
  title: z.string(),
  genre: z.string(),
  ageRating: z.string(),
  rating: z.number(),
  description: z.string(),
  imageURL: z.string(),
  malURL: z.string().optional(),
  id: z.string().optional(),
});

const FilterAnimeRecommendationsInputSchema = z.object({
  genre: z.string().describe('The genre of anime to filter by.'),
  ageRating: z.string().describe('The age rating of anime to filter by (10-14, 15-18, or 18+).'),
});
export type FilterAnimeRecommendationsInput = z.infer<typeof FilterAnimeRecommendationsInputSchema>;

const FilterAnimeRecommendationsOutputSchema = z.array(AnimeSchema).describe('A list of up to 3 anime recommendations.');
export type FilterAnimeRecommendationsOutput = z.infer<typeof FilterAnimeRecommendationsOutputSchema>;


export async function filterAnimeRecommendations(input: FilterAnimeRecommendationsInput): Promise<FilterAnimeRecommendationsOutput> {
  return filterAnimeRecommendationsFlow(input);
}


const filterAnimeRecommendationsFlow = ai.defineFlow(
  {
    name: 'filterAnimeRecommendationsFlow',
    inputSchema: FilterAnimeRecommendationsInputSchema,
    outputSchema: FilterAnimeRecommendationsOutputSchema,
  },
  async ({ genre, ageRating }) => {
    
    const recommendedAnime = animeList
      .filter(anime => anime.genre === genre && anime.ageRating === ageRating)
      .sort((a, b) => b.rating - a.rating)
      .slice(0, 3);
      
    return recommendedAnime;
  }
);
