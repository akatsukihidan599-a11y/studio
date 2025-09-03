'use server';

/**
 * @fileOverview Filters anime recommendations based on genre and age rating using AI.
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

const RecommendationTitlesSchema = z.object({
  titles: z.array(z.string()).describe('A list of up to 3 anime titles.'),
});

const prompt = ai.definePrompt({
  name: 'filterAnimeRecommendationsPrompt',
  input: {schema: FilterAnimeRecommendationsInputSchema.extend({ animeList: z.array(AnimeSchema) })},
  output: {schema: RecommendationTitlesSchema},
  prompt: `You are an AI anime recommendation expert. Your job is to return a list of up to 3 anime titles from the provided list that best match the given genre and age rating.

Only return anime that strictly match the provided genre and age rating. Sort the results by rating in descending order.

Genre: {{{genre}}}
Age Rating: {{{ageRating}}}

Here is the list of anime to filter from:
{{#each animeList}}
- Title: {{this.title}}, Genre: {{this.genre}}, Age Rating: {{this.ageRating}}, Rating: {{this.rating}}
{{/each}}`,
});

const filterAnimeRecommendationsFlow = ai.defineFlow(
  {
    name: 'filterAnimeRecommendationsFlow',
    inputSchema: FilterAnimeRecommendationsInputSchema,
    outputSchema: FilterAnimeRecommendationsOutputSchema,
  },
  async (input) => {
    const relevantAnime = animeList.filter(anime => anime.genre === input.genre && anime.ageRating === input.ageRating);
    
    if (relevantAnime.length === 0) {
      return [];
    }

    const { output } = await prompt({ ...input, animeList: relevantAnime });
    
    if (!output || !output.titles) {
      return [];
    }

    const recommendedAnime = output.titles
      .map(title => animeList.find(anime => anime.title === title))
      .filter((anime): anime is Anime => !!anime);
      
    return recommendedAnime;
  }
);
