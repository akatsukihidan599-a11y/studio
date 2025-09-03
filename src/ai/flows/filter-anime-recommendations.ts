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

const FilterAnimeRecommendationsInputSchema = z.object({
  genre: z.string().describe('The genre of anime to filter by.'),
  ageRating: z.string().describe('The age rating of anime to filter by (10-14, 15-18, or 18+).'),
  animeList: z.array(
    z.object({
      title: z.string(),
      genre: z.string(),
      ageRating: z.string(),
      rating: z.number(),
      description: z.string(),
    })
  ).describe('A list of anime to filter.'),
});
export type FilterAnimeRecommendationsInput = z.infer<typeof FilterAnimeRecommendationsInputSchema>;

const FilterAnimeRecommendationsOutputSchema = z.array(
  z.object({
    title: z.string(),
    genre: z.string(),
    ageRating: z.string(),
    rating: z.number(),
    description: z.string(),
  })
).describe('A list of up to 3 anime recommendations filtered by genre and age rating.');
export type FilterAnimeRecommendationsOutput = z.infer<typeof FilterAnimeRecommendationsOutputSchema>;

export async function filterAnimeRecommendations(input: FilterAnimeRecommendationsInput): Promise<FilterAnimeRecommendationsOutput> {
  return filterAnimeRecommendationsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'filterAnimeRecommendationsPrompt',
  input: {schema: FilterAnimeRecommendationsInputSchema},
  output: {schema: FilterAnimeRecommendationsOutputSchema},
  prompt: `You are an AI anime recommendation expert. You will receive a list of anime,
a genre, and an age rating. Your job is to return a filtered list of the top 3 highest-rated anime that matches
the genre and age rating, choosing anime from the list. The returned list should be sorted by rating in descending order.
If the list has any anime that do not match, then do not return those in the list.
Only return anime that match both the genre and age rating.

Genre: {{{genre}}}
Age Rating: {{{ageRating}}}

Here is the list of anime:
{{#each animeList}}
- Title: {{this.title}}, Genre: {{this.genre}}, Age Rating: {{this.ageRating}}, Rating: {{this.rating}}, Description: {{this.description}}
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
