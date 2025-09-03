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
  animeList: z.array(AnimeSchema).describe('A list of anime to filter.'),
});
export type FilterAnimeRecommendationsInput = z.infer<typeof FilterAnimeRecommendationsInputSchema>;

const FilterAnimeRecommendationsOutputSchema = z.array(AnimeSchema).describe('A list of up to 3 anime recommendations.');
export type FilterAnimeRecommendationsOutput = z.infer<typeof FilterAnimeRecommendationsOutputSchema>;

export async function filterAnimeRecommendations(input: FilterAnimeRecommendationsInput): Promise<FilterAnimeRecommendationsOutput> {
  return filterAnimeRecommendationsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'filterAnimeRecommendationsPrompt',
  input: {schema: FilterAnimeRecommendationsInputSchema},
  output: {schema: FilterAnimeRecommendationsOutputSchema},
  prompt: `You are an AI anime recommendation expert. Your job is to return a list of up to 3 anime recommendations based on a given genre, age rating, and a list of available anime.

The recommendations should be sorted by rating in descending order.

1.  Select all anime that exactly match the user's selected genre AND age rating. The genre match must be exact.
2.  If you find 3 or more matches, return the top 3 highest-rated ones.
3.  If you find fewer than 3 matches, return all of them. Do not include anime from any other genre.
4.  The final output must be a list containing only anime that strictly match the requested genre and age rating.

Genre: {{{genre}}}
Age Rating: {{{ageRating}}}

Here is the list of anime to filter from:
{{#each animeList}}
- Title: {{this.title}}, Genre: {{this.genre}}, Age Rating: {{this.ageRating}}, Rating: {{this.rating}}, Description: {{this.description}}, Image URL: {{this.imageURL}}, MAL URL: {{this.malURL}}
{{/each}}`,
});

const filterAnimeRecommendationsFlow = ai.defineFlow(
  {
    name: 'filterAnimeRecommendationsFlow',
    inputSchema: FilterAnimeRecommendationsInputSchema,
    outputSchema: FilterAnimeRecommendationsOutputSchema,
  },
  async (input, streamingCallback) => {
    const maxRetries = 3;
    for (let i = 0; i < maxRetries; i++) {
      try {
        const {output} = await prompt(input);
        return output!;
      } catch (e) {
        if (i < maxRetries - 1) {
          await new Promise(resolve => setTimeout(resolve, 2000)); // Wait 2 seconds before retrying
        } else {
          throw e;
        }
      }
    }
    // Should be unreachable
    return [];
  }
);
