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
).describe('A list of exactly 3 anime recommendations.');
export type FilterAnimeRecommendationsOutput = z.infer<typeof FilterAnimeRecommendationsOutputSchema>;

export async function filterAnimeRecommendations(input: FilterAnimeRecommendationsInput): Promise<FilterAnimeRecommendationsOutput> {
  return filterAnimeRecommendationsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'filterAnimeRecommendationsPrompt',
  input: {schema: FilterAnimeRecommendationsInputSchema},
  output: {schema: FilterAnimeRecommendationsOutputSchema},
  prompt: `You are an AI anime recommendation expert. Your job is to return a list of exactly 3 anime recommendations based on a given genre, age rating, and a list of available anime.

The recommendations should be sorted by rating in descending order.

1.  First, select all anime that match BOTH the user's selected genre AND age rating.
2.  If you find 3 or more matches, return the top 3 highest-rated ones.
3.  If you find fewer than 3 matches, include all of them in your result set. Then, to fill the remaining slots to reach a total of 3 recommendations, select the highest-rated anime that match the user's selected age rating, but are from ANY genre OTHER THAN the user's selected genre. Make sure not to include any anime you have already selected.
4.  The final output MUST be a list containing exactly 3 anime.

Genre: {{{genre}}}
Age Rating: {{{ageRating}}}

Here is the list of anime to filter from:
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
